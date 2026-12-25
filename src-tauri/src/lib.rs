mod books;
mod db;
mod error;
mod updater;

use std::path::{Path, PathBuf};
use std::sync::{Mutex, MutexGuard, PoisonError};

use rusqlite::Connection;
use serde::Serialize;
use serde_json::{Map, Value};
use tauri::ipc::Response;
use tauri::{AppHandle, Emitter, Manager, State, WebviewUrl, WebviewWindowBuilder};
use tauri_plugin_opener::OpenerExt;

use error::{Result, invalid};

struct Db(Mutex<Connection>);

impl Db {
    fn lock(&self) -> MutexGuard<'_, Connection> {
        // Every write is a single statement or a transaction, so a poisoned lock is still consistent.
        self.0.lock().unwrap_or_else(PoisonError::into_inner)
    }

    fn books_dir(&self) -> Result<PathBuf> {
        match db::setting(&self.lock(), "booksDir")? {
            Some(Value::String(dir)) => Ok(dir.into()),
            _ => invalid("Choose your books folder in Settings first."),
        }
    }
}

// `async` keeps file and database work off the main thread.

#[tauri::command(async)]
fn settings_get(db: State<Db>) -> Result<Map<String, Value>> {
    db::settings(&db.lock())
}

#[tauri::command(async)]
fn settings_set(app: AppHandle, db: State<Db>, key: String, value: Value) -> Result<()> {
    db::set_setting(&db.lock(), &key, &value)?;
    app.emit("settings-changed", ())?;
    Ok(())
}

#[tauri::command(async)]
fn progress_list(db: State<Db>) -> Result<Vec<db::LessonProgress>> {
    db::progress(&db.lock())
}

#[tauri::command(async)]
fn lesson_open(db: State<Db>, lesson_id: String, unit_id: String) -> Result<()> {
    db::open_lesson(&db.lock(), &lesson_id, &unit_id)
}

#[tauri::command(async)]
fn lesson_advance(db: State<Db>, lesson_id: String, stage: i64, completed: bool, skill_ids: Vec<String>) -> Result<()> {
    db::advance_lesson(&mut db.lock(), &lesson_id, stage, completed, &skill_ids)
}

#[tauri::command(async)]
fn lesson_results(db: State<Db>, lesson_id: String) -> Result<Vec<db::ExerciseResult>> {
    db::lesson_results(&db.lock(), &lesson_id)
}

#[tauri::command(async)]
fn attempt_add(db: State<Db>, attempt: db::Attempt, context: String) -> Result<()> {
    db::add_attempt(&mut db.lock(), &attempt, &context)
}

#[tauri::command(async)]
fn skills_list(db: State<Db>) -> Result<Vec<db::SkillState>> {
    db::skills(&db.lock())
}

#[tauri::command(async)]
fn exam_submit(db: State<Db>, exam: db::ExamSubmission) -> Result<i64> {
    db::submit_exam(&mut db.lock(), &exam)
}

#[tauri::command(async)]
fn exams_list(db: State<Db>) -> Result<Vec<db::ExamSummary>> {
    db::exams(&db.lock())
}

#[tauri::command(async)]
fn session_start(db: State<Db>, kind: String) -> Result<i64> {
    db::start_session(&db.lock(), &kind)
}

#[tauri::command(async)]
fn session_touch(db: State<Db>, id: i64) -> Result<()> {
    db::touch_session(&db.lock(), id)
}

#[tauri::command(async)]
fn activity_list(db: State<Db>, days: i64) -> Result<Vec<db::DayActivity>> {
    db::activity(&db.lock(), days)
}

#[tauri::command(async)]
fn notes_list(db: State<Db>, lesson_ids: Vec<String>) -> Result<Vec<db::Note>> {
    db::notes(&db.lock(), &lesson_ids)
}

#[tauri::command(async)]
fn note_add(db: State<Db>, lesson_id: String, body: String, video_id: Option<String>, video_seconds: Option<f64>) -> Result<i64> {
    db::add_note(&db.lock(), &lesson_id, &body, video_id.as_deref().zip(video_seconds))
}

#[tauri::command(async)]
fn note_update(db: State<Db>, id: i64, body: String) -> Result<()> {
    db::update_note(&db.lock(), id, &body)
}

#[tauri::command(async)]
fn note_delete(db: State<Db>, id: i64) -> Result<()> {
    db::delete_note(&db.lock(), id)
}

#[tauri::command(async)]
fn data_export(db: State<Db>, path: PathBuf) -> Result<()> {
    let data = db::export(&db.lock())?;
    std::fs::write(path, serde_json::to_vec_pretty(&data)?)?;
    Ok(())
}

#[tauri::command(async)]
fn data_import(app: AppHandle, db: State<Db>, path: PathBuf) -> Result<()> {
    let data = serde_json::from_slice(&std::fs::read(path)?)?;
    db::import(&mut db.lock(), &data)?;
    app.emit("settings-changed", ())?;
    Ok(())
}

#[tauri::command(async)]
fn books_status(db: State<Db>) -> Result<Vec<books::BookStatus>> {
    books::status(&db.books_dir()?)
}

#[tauri::command(async)]
fn book_size(db: State<Db>, book_id: String) -> Result<u64> {
    Ok(books::locate(&db.books_dir()?, &book_id)?.metadata()?.len())
}

#[tauri::command(async)]
fn book_read(db: State<Db>, book_id: String, start: u64, end: u64) -> Result<Response> {
    let path = books::locate(&db.books_dir()?, &book_id)?;
    Ok(Response::new(books::read_range(&path, start, end)?))
}

#[tauri::command(async)]
fn book_open_external(app: AppHandle, db: State<Db>, book_id: String) -> Result<()> {
    let path = books::locate(&db.books_dir()?, &book_id)?;
    app.opener().open_path(path.to_string_lossy(), None::<&str>)?;
    Ok(())
}

#[derive(Clone, Serialize)]
#[serde(rename_all = "camelCase")]
struct ReaderTarget {
    book_id: String,
    page: u32,
}

/// Shows a book page in the reader window, reusing the window if it is open.
#[tauri::command]
async fn reader_open(app: AppHandle, db: State<'_, Db>, book_id: String, page: u32) -> Result<()> {
    books::locate(&db.books_dir()?, &book_id)?; // Report a missing file here, not in an empty window.
    if let Some(window) = app.get_webview_window("reader") {
        window.emit("reader-goto", ReaderTarget { book_id, page })?;
        window.unminimize()?;
        window.set_focus()?;
        return Ok(());
    }
    // The id is one of the registry's plain ASCII ids, checked by `locate`.
    let url = WebviewUrl::App(format!("index.html?book={book_id}&page={page}").into());
    WebviewWindowBuilder::new(&app, "reader", url)
        .title("Book reader")
        .inner_size(920.0, 1040.0)
        .min_inner_size(480.0, 400.0)
        .build()?;
    Ok(())
}

fn open_database(dir: &Path) -> Result<Connection> {
    std::fs::create_dir_all(dir)?;
    db::open(&dir.join("progress.db"))
}

#[cfg_attr(mobile, tauri::mobile_entry_point)]
pub fn run() {
    let context = tauri::generate_context!();
    // Without a signing key nothing can be verified, so the app then only links to the download page.
    let signed = context.config().plugins.0.get("updater").and_then(|u| u["pubkey"].as_str()).is_some_and(|k| !k.is_empty());
    tauri::Builder::default()
        .plugin(tauri_plugin_dialog::init())
        .plugin(tauri_plugin_opener::init())
        .plugin(tauri_plugin_process::init())
        .setup(move |app| {
            if signed {
                app.handle().plugin(tauri_plugin_updater::Builder::new().build())?;
            }
            // The override lets tests run the real app without touching student data.
            let dir = match std::env::var_os("MATH_COMPANION_DATA_DIR") {
                Some(dir) => dir.into(),
                None => app.path().app_data_dir()?,
            };
            app.manage(Db(Mutex::new(open_database(&dir)?)));
            Ok(())
        })
        .invoke_handler(tauri::generate_handler![
            settings_get,
            settings_set,
            progress_list,
            lesson_open,
            lesson_advance,
            lesson_results,
            attempt_add,
            skills_list,
            exam_submit,
            exams_list,
            session_start,
            session_touch,
            activity_list,
            notes_list,
            note_add,
            note_update,
            note_delete,
            data_export,
            data_import,
            books_status,
            book_size,
            book_read,
            book_open_external,
            reader_open,
            updater::github_releases_url,
            updater::github_check_release,
            updater::data_auto_backup,
        ])
        .run(context)
        .expect("failed to start Math Companion");
}
