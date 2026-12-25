//! Checks GitHub for a newer release and backs up student data before an update.
//! Downloading and installing is done by `tauri-plugin-updater`, once a signing key is configured.

use std::path::{Path, PathBuf};
use std::time::Duration;

use reqwest::StatusCode;
use rusqlite::Connection;
use semver::Version;
use serde::{Deserialize, Serialize};
use tauri::{AppHandle, State};

use crate::Db;
use crate::error::{Result, invalid};

const REPO: &str = "manuelrdev/math-companion";
const MAX_BACKUPS: usize = 5;

#[derive(Debug, PartialEq, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ReleaseInfo {
    current_version: String,
    latest_version: String,
    available: bool,
    notes: String,
    published_at: Option<String>,
    release_url: String,
    can_auto_install: bool,
}

#[derive(Deserialize)]
struct GitHubRelease {
    tag_name: String,
    body: Option<String>,
    published_at: Option<String>,
    html_url: String,
}

fn releases_url() -> String {
    format!("https://github.com/{REPO}/releases/latest")
}

/// A tag that is not a version never counts as newer, or it would be announced forever.
fn is_newer(current: &str, latest: &str) -> bool {
    let read = |v: &str| Version::parse(v.trim().trim_start_matches('v')).ok();
    matches!((read(current), read(latest)), (Some(c), Some(l)) if l > c)
}

/// `None` means that nothing has been released yet.
fn describe(current: &str, release: Option<GitHubRelease>) -> ReleaseInfo {
    let Some(r) = release else {
        return ReleaseInfo {
            current_version: current.into(),
            latest_version: current.into(),
            available: false,
            notes: String::new(),
            published_at: None,
            release_url: releases_url(),
            can_auto_install: false,
        };
    };
    ReleaseInfo {
        current_version: current.into(),
        latest_version: r.tag_name.trim().trim_start_matches('v').into(),
        available: is_newer(current, &r.tag_name),
        notes: r.body.unwrap_or_default(),
        published_at: r.published_at,
        release_url: r.html_url,
        can_auto_install: false,
    }
}

async fn latest_release() -> Result<Option<GitHubRelease>> {
    // The provider the updater plugin installs too; the alternative needs extra build tools on Windows.
    // Installing fails only if one is already there, which is just as good.
    #[allow(deprecated)]
    let _ = rustls::crypto::ring::default_provider().install_default();
    let response = reqwest::Client::builder()
        .user_agent("MathCompanion-Updater")
        .timeout(Duration::from_secs(10))
        .build()?
        .get(format!("https://api.github.com/repos/{REPO}/releases/latest"))
        .send()
        .await?;
    match response.status() {
        StatusCode::NOT_FOUND => Ok(None),
        s if s.is_success() => Ok(Some(response.json().await?)),
        s => invalid(format!("GitHub answered with an error ({s}).")),
    }
}

#[tauri::command]
pub fn github_releases_url() -> String {
    releases_url()
}

#[tauri::command]
pub async fn github_check_release(app: AppHandle) -> Result<ReleaseInfo> {
    Ok(describe(&app.package_info().version.to_string(), latest_release().await?))
}

/// Copies the student's data into a `backups` folder next to it.
#[tauri::command(async)]
pub fn data_auto_backup(db: State<Db>) -> Result<PathBuf> {
    backup(&db.lock(), crate::db::now())
}

/// SQLite makes the copy. The newest answers may still be in the write-ahead log, which a plain file copy would miss.
fn backup(conn: &Connection, at: i64) -> Result<PathBuf> {
    let Some(dir) = conn.path().and_then(|p| Path::new(p).parent()) else {
        return invalid("There is no data file to back up.");
    };
    let backups = dir.join("backups");
    std::fs::create_dir_all(&backups)?;
    let target = backups.join(format!("pre-update-{at}.db"));
    conn.execute("VACUUM INTO ?1", [target.to_string_lossy()])?;
    prune(&backups, MAX_BACKUPS)?;
    Ok(target)
}

/// Deletes all but the newest `keep` automatic backups. Other files are left alone.
fn prune(dir: &Path, keep: usize) -> Result<()> {
    let mut found = Vec::new();
    for entry in std::fs::read_dir(dir)? {
        let path = entry?.path();
        let stamp = path
            .file_name()
            .and_then(|n| n.to_str()?.strip_prefix("pre-update-")?.strip_suffix(".db")?.parse::<i64>().ok());
        if let Some(stamp) = stamp {
            found.push((stamp, path));
        }
    }
    found.sort();
    for (_, old) in found.iter().rev().skip(keep) {
        std::fs::remove_file(old)?;
    }
    Ok(())
}

#[cfg(test)]
mod tests {
    use super::*;

    #[test]
    fn compares_versions() {
        for (current, latest) in [("0.1.1", "0.2.0"), ("v0.1.1", "v0.2.0"), ("0.9.0", "0.10.0"), ("0.2.0-beta.1", "0.2.0")] {
            assert!(is_newer(current, latest), "{latest} is newer than {current}");
            assert!(!is_newer(latest, current));
        }
        assert!(!is_newer("0.2.0", "v0.2.0"));
        assert!(!is_newer("0.2.0", "nightly"));
    }

    #[test]
    fn describes_a_release_or_none() {
        let none = describe("0.2.0", None);
        assert!(!none.available && none.latest_version == "0.2.0" && none.release_url.starts_with("https://github.com/"));
        let json = r#"{"tag_name": "v0.3.0", "body": null, "published_at": null, "html_url": "https://github.com/x", "draft": false}"#;
        let some = describe("0.2.0", Some(serde_json::from_str(json).unwrap()));
        assert_eq!((some.available, some.latest_version.as_str(), some.can_auto_install), (true, "0.3.0", false));
    }

    #[test]
    fn backup_includes_answers_not_yet_in_the_main_file() {
        let dir = tempfile::tempdir().unwrap();
        let conn = crate::db::open(&dir.path().join("progress.db")).unwrap();
        crate::db::add_note(&conn, "a.u1.b", "just written", None).unwrap();
        let copy = crate::db::open(&backup(&conn, 1).unwrap()).unwrap();
        assert_eq!(crate::db::notes(&copy, &["a.u1.b".into()]).unwrap()[0].body, "just written");
        assert!(backup(&Connection::open_in_memory().unwrap(), 1).is_err());
    }

    #[test]
    fn keeps_the_newest_backups_and_other_files() {
        let dir = tempfile::tempdir().unwrap();
        for stamp in [900, 1000, 1100, 1200, 1300, 1400, 1500] {
            std::fs::write(dir.path().join(format!("pre-update-{stamp}.db")), "x").unwrap();
        }
        std::fs::write(dir.path().join("mine.db"), "x").unwrap();
        prune(dir.path(), 5).unwrap();
        let mut left: Vec<String> =
            std::fs::read_dir(dir.path()).unwrap().map(|e| e.unwrap().file_name().into_string().unwrap()).collect();
        left.sort();
        assert_eq!(left.len(), 6);
        assert!(left.contains(&"mine.db".into()) && left.contains(&"pre-update-1100.db".into()));
        assert!(!left.contains(&"pre-update-900.db".into()) && !left.contains(&"pre-update-1000.db".into()));
    }

    /// Needs a connection: `cargo test -- --ignored`.
    #[test]
    #[ignore]
    fn reads_the_real_release_page() {
        let release = tauri::async_runtime::block_on(latest_release()).unwrap();
        let info = describe("0.0.1", release);
        assert!(info.available && info.release_url.contains(REPO), "{info:?}");
    }
}
