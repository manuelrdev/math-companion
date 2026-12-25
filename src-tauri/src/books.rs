//! Finds the student's textbook PDFs. Only files matching the registry can be read.

use std::fs::File;
use std::io::{Read, Seek, SeekFrom};
use std::path::{Path, PathBuf};

use serde::{Deserialize, Serialize};

use crate::error::{AppError, Result, invalid};

const REGISTRY: &str = include_str!("../../shared/books.json");
pub const MAX_CHUNK: u64 = 16 * 1024 * 1024;

#[derive(Deserialize)]
struct Book {
    id: String,
    #[serde(rename = "match")]
    pattern: String,
}

#[derive(Serialize)]
#[serde(rename_all = "camelCase")]
pub struct BookStatus {
    pub id: String,
    pub file_name: Option<String>,
    pub problem: Option<String>,
}

fn registry() -> Vec<Book> {
    serde_json::from_str(REGISTRY).expect("shared/books.json is valid")
}

/// The pattern must appear in the name and not run into a digit, so volume 1 never matches volume 10.
fn matches(name: &str, pattern: &str) -> bool {
    let (name, pattern) = (name.to_lowercase(), pattern.to_lowercase());
    name.match_indices(&pattern).any(|(i, m)| !name[i + m.len()..].starts_with(|c: char| c.is_ascii_digit()))
}

fn pdfs(dir: &Path) -> Result<Vec<PathBuf>> {
    let mut out = Vec::new();
    for entry in std::fs::read_dir(dir)? {
        let path = entry?.path();
        if path.extension().is_some_and(|e| e.eq_ignore_ascii_case("pdf")) && path.is_file() {
            out.push(path);
        }
    }
    out.sort();
    Ok(out)
}

fn pick(files: &[PathBuf], book: &Book) -> Result<PathBuf> {
    let name = |p: &PathBuf| p.file_name().unwrap_or_default().to_string_lossy().into_owned();
    let hits: Vec<_> = files.iter().filter(|p| matches(&name(p), &book.pattern)).collect();
    match hits[..] {
        [one] => Ok(one.clone()),
        [] => invalid(format!("No PDF in the folder has “{}” in its name.", book.pattern)),
        _ => invalid(format!("{} PDFs have “{}” in their names. Keep one in the folder.", hits.len(), book.pattern)),
    }
}

pub fn status(dir: &Path) -> Result<Vec<BookStatus>> {
    let files = pdfs(dir)?;
    Ok(registry()
        .iter()
        .map(|book| match pick(&files, book) {
            Ok(p) => BookStatus {
                id: book.id.clone(),
                file_name: p.file_name().map(|n| n.to_string_lossy().into_owned()),
                problem: None,
            },
            Err(e) => BookStatus { id: book.id.clone(), file_name: None, problem: Some(e.to_string()) },
        })
        .collect())
}

pub fn locate(dir: &Path, id: &str) -> Result<PathBuf> {
    let books = registry();
    let book = books.iter().find(|b| b.id == id).ok_or_else(|| AppError::Invalid(format!("Unknown book: {id}")))?;
    pick(&pdfs(dir)?, book)
}

/// Bytes `start..end`, clipped to the file.
pub fn read_range(path: &Path, start: u64, end: u64) -> Result<Vec<u8>> {
    if end < start || end - start > MAX_CHUNK {
        return invalid("Invalid byte range.");
    }
    let mut file = File::open(path)?;
    file.seek(SeekFrom::Start(start))?;
    let mut out = Vec::with_capacity((end - start) as usize);
    file.take(end - start).read_to_end(&mut out)?;
    Ok(out)
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn volume_numbers_do_not_run_together() {
        assert!(matches("fundamentos-da-matematica-elementar-1--2.pdf", "matematica-elementar-1"));
        assert!(!matches("fundamentos-da-matematica-elementar-10.pdf", "matematica-elementar-1"));
        assert!(!matches("fundamentos-da-matematica-elementar-2-.pdf", "matematica-elementar-1"));
    }

    #[test]
    fn finds_books_and_reports_missing_or_duplicate_ones() {
        let dir = tempfile::tempdir().unwrap();
        for name in ["MC_MATEM_EM.PDF", "x matematica-elementar-3.pdf", "y matematica-elementar-3.pdf", "Basic Mathematics.txt"] {
            std::fs::write(dir.path().join(name), "0123456789").unwrap();
        }
        let all = status(dir.path()).unwrap();
        assert_eq!(all.len(), 14);
        assert_eq!(all.iter().filter(|b| b.file_name.is_some()).count(), 1);
        assert!(locate(dir.path(), "FME_3").unwrap_err().to_string().contains("2 PDFs"));
        assert!(locate(dir.path(), "LANG_BM").is_err());
        assert!(locate(dir.path(), "../../etc/passwd").is_err());
        let path = locate(dir.path(), "MC_MATEM").unwrap();
        assert_eq!(read_range(&path, 2, 5).unwrap(), b"234");
        assert_eq!(read_range(&path, 8, 50).unwrap(), b"89");
        assert!(read_range(&path, 5, 2).is_err());
        assert!(read_range(&path, 0, MAX_CHUNK + 1).is_err());
    }
}
