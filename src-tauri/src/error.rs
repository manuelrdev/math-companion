use serde::{Serialize, Serializer};

#[derive(Debug, thiserror::Error)]
pub enum AppError {
    #[error("Database error: {0}")]
    Db(#[from] rusqlite::Error),
    #[error("File error: {0}")]
    Io(#[from] std::io::Error),
    #[error("Invalid JSON: {0}")]
    Json(#[from] serde_json::Error),
    #[error("Window error: {0}")]
    Tauri(#[from] tauri::Error),
    #[error("Could not open the file: {0}")]
    Opener(#[from] tauri_plugin_opener::Error),
    #[error("Could not reach GitHub: {0}")]
    Network(#[from] reqwest::Error),
    #[error("{0}")]
    Invalid(String),
}

impl Serialize for AppError {
    fn serialize<S: Serializer>(&self, s: S) -> std::result::Result<S::Ok, S::Error> {
        s.serialize_str(&self.to_string())
    }
}

pub type Result<T> = std::result::Result<T, AppError>;

pub fn invalid<T>(message: impl Into<String>) -> Result<T> {
    Err(AppError::Invalid(message.into()))
}
