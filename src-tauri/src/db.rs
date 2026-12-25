//! Student data. Every function takes a plain connection so it can be tested without Tauri.

use std::path::Path;
use std::time::{SystemTime, UNIX_EPOCH};

use rusqlite::types::{Value as Sql, ValueRef};
use rusqlite::{Connection, OptionalExtension, params, params_from_iter};
use serde::{Deserialize, Serialize};
use serde_json::{Map, Value};

use crate::error::{Result, invalid};

const MIGRATIONS: &[&str] = &[include_str!("../migrations/0001_init.sql")];
const EXPORT_FORMAT: &str = "math-companion-progress";
/// Parents before children, so foreign keys hold while importing.
const TABLES: &[&str] = &[
    "settings",
    "lesson_progress",
    "exam_attempts",
    "attempts",
    "skill_mastery",
    "review_cards",
    "notes",
    "study_sessions",
];
const SETTINGS: &[&str] =
    &["theme", "booksDir", "sidebarOpen", "drawerOpen", "welcomeSeen", "preferredSubject", "autoCheckUpdates"];
/// Where a student can start: a subject, or the Pre-Calculus Path.
const STARTS: &[&str] = &["precalc", "algebra", "trig", "calc1"];
/// Settings that describe this computer, not the student. Never exported or replaced.
const LOCAL_SETTING: &str = "booksDir";

pub fn open(path: &Path) -> Result<Connection> {
    let mut conn = Connection::open(path)?;
    conn.pragma_update(None, "journal_mode", "WAL")?;
    conn.busy_timeout(std::time::Duration::from_secs(5))?;
    prepare(&mut conn)?;
    Ok(conn)
}

fn prepare(conn: &mut Connection) -> Result<()> {
    conn.pragma_update(None, "foreign_keys", true)?;
    let version = schema_version(conn)?;
    if version > MIGRATIONS.len() {
        return invalid("This data was created by a newer version of Math Companion. Update the app to open it.");
    }
    for sql in &MIGRATIONS[version..] {
        let tx = conn.transaction()?;
        tx.execute_batch(sql)?;
        tx.commit()?;
    }
    Ok(())
}

fn schema_version(conn: &Connection) -> Result<usize> {
    Ok(conn.query_row("PRAGMA user_version", [], |r| r.get::<_, i64>(0))? as usize)
}

pub fn now() -> i64 {
    SystemTime::now().duration_since(UNIX_EPOCH).map_or(0, |d| d.as_millis() as i64)
}

// ---------------------------------------------------------------- settings

pub fn settings(conn: &Connection) -> Result<Map<String, Value>> {
    let mut stmt = conn.prepare("SELECT key, value FROM settings")?;
    let rows = stmt.query_map([], |r| Ok((r.get::<_, String>(0)?, r.get::<_, String>(1)?)))?;
    let mut out = Map::new();
    for row in rows {
        let (key, value) = row?;
        out.insert(key, serde_json::from_str(&value)?);
    }
    Ok(out)
}

pub fn setting(conn: &Connection, key: &str) -> Result<Option<Value>> {
    let text: Option<String> = conn
        .query_row("SELECT value FROM settings WHERE key = ?1", [key], |r| r.get(0))
        .optional()?;
    Ok(text.map(|t| serde_json::from_str(&t)).transpose()?)
}

pub fn set_setting(conn: &Connection, key: &str, value: &Value) -> Result<()> {
    if !SETTINGS.contains(&key) {
        return invalid(format!("Unknown setting: {key}"));
    }
    if !valid_setting(key, value) {
        return invalid(format!("{key} cannot be {value}"));
    }
    conn.execute(
        "INSERT INTO settings (key, value) VALUES (?1, ?2) ON CONFLICT (key) DO UPDATE SET value = excluded.value",
        params![key, value.to_string()],
    )?;
    Ok(())
}

fn valid_setting(key: &str, value: &Value) -> bool {
    key != "preferredSubject" || value.is_null() || value.as_str().is_some_and(|v| STARTS.contains(&v))
}

// ---------------------------------------------------------------- progress

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct LessonProgress {
    pub lesson_id: String,
    pub unit_id: String,
    pub stage: i64,
    pub started_at: i64,
    pub completed_at: Option<i64>,
    pub last_opened_at: i64,
}

pub fn progress(conn: &Connection) -> Result<Vec<LessonProgress>> {
    let mut stmt = conn.prepare(
        "SELECT lesson_id, unit_id, stage, started_at, completed_at, last_opened_at
         FROM lesson_progress ORDER BY last_opened_at DESC",
    )?;
    let rows = stmt.query_map([], |r| {
        Ok(LessonProgress {
            lesson_id: r.get(0)?,
            unit_id: r.get(1)?,
            stage: r.get(2)?,
            started_at: r.get(3)?,
            completed_at: r.get(4)?,
            last_opened_at: r.get(5)?,
        })
    })?;
    Ok(rows.collect::<rusqlite::Result<_>>()?)
}

pub fn open_lesson(conn: &Connection, lesson_id: &str, unit_id: &str) -> Result<()> {
    if !lesson_id.starts_with(&format!("{unit_id}.")) {
        return invalid(format!("Lesson {lesson_id} is not part of unit {unit_id}"));
    }
    conn.execute(
        "INSERT INTO lesson_progress (lesson_id, unit_id, started_at, last_opened_at) VALUES (?1, ?2, ?3, ?3)
         ON CONFLICT (lesson_id) DO UPDATE SET last_opened_at = excluded.last_opened_at",
        params![lesson_id, unit_id, now()],
    )?;
    Ok(())
}

/// Records how far a lesson has come. Stages only move forward. Completing a
/// lesson schedules its skills for review, starting tomorrow.
pub fn advance_lesson(conn: &mut Connection, lesson_id: &str, stage: i64, completed: bool, skill_ids: &[String]) -> Result<()> {
    let tx = conn.transaction()?;
    let at = now();
    tx.execute(
        "UPDATE lesson_progress SET stage = max(stage, ?2),
           completed_at = CASE WHEN ?3 THEN coalesce(completed_at, ?4) ELSE completed_at END WHERE lesson_id = ?1",
        params![lesson_id, stage, completed, at],
    )?;
    if completed {
        for skill in skill_ids {
            tx.execute(
                "INSERT INTO skill_mastery (skill_id, lesson_id, updated_at) VALUES (?1, ?2, ?3) ON CONFLICT (skill_id) DO NOTHING",
                params![skill, lesson_id, at],
            )?;
            tx.execute(
                "INSERT INTO review_cards (skill_id, due_at, interval_days) VALUES (?1, ?2, 1) ON CONFLICT (skill_id) DO NOTHING",
                params![skill, at + DAY_MS],
            )?;
        }
    }
    tx.commit()?;
    Ok(())
}

// ---------------------------------------------------- attempts and mastery

const DAY_MS: i64 = 86_400_000;

#[derive(Debug, Clone, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct Attempt {
    pub exercise_id: String,
    pub lesson_id: String,
    pub seed: Option<i64>,
    pub answer: String,
    pub correct: bool,
    /// 3 means the full solution was open.
    pub hints_used: i64,
    pub duration_ms: i64,
    pub skill_ids: Vec<String>,
}

/// Credit for a correct answer falls with each hint; an open solution earns none.
fn credit(a: &Attempt) -> f64 {
    if a.correct { [1.0, 0.85, 0.6, 0.0][a.hints_used.clamp(0, 3) as usize] } else { 0.0 }
}

fn insert_attempt(conn: &Connection, a: &Attempt, context: &str, exam: Option<i64>, at: i64) -> Result<()> {
    conn.execute(
        "INSERT INTO attempts (exercise_id, lesson_id, generator_seed, context, exam_attempt_id, answer, correct, hints_used, duration_ms, created_at)
         VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7, ?8, ?9, ?10)",
        params![a.exercise_id, a.lesson_id, a.seed, context, exam, a.answer, a.correct, a.hints_used, a.duration_ms, at],
    )?;
    for skill in &a.skill_ids {
        let seen: Option<(f64, i64)> = conn
            .query_row("SELECT mastery, evidence FROM skill_mastery WHERE skill_id = ?1", [skill], |r| Ok((r.get(0)?, r.get(1)?)))
            .optional()?;
        let (mastery, evidence) = seen.unwrap_or((0.0, 0));
        // Early answers count little, so one lucky guess is not mastery. Later ones settle to a steady weight.
        let weight = if context == "exam" { 0.35 } else { 0.25 };
        let next = mastery + weight * (credit(a) - mastery);
        conn.execute(
            "INSERT INTO skill_mastery (skill_id, lesson_id, mastery, evidence, updated_at) VALUES (?1, ?2, ?3, ?4, ?5)
             ON CONFLICT (skill_id) DO UPDATE SET mastery = excluded.mastery, evidence = excluded.evidence, updated_at = excluded.updated_at",
            params![skill, a.lesson_id, next, evidence + 1, at],
        )?;
    }
    Ok(())
}

pub fn add_attempt(conn: &mut Connection, a: &Attempt, context: &str) -> Result<()> {
    if context != "lesson" && context != "review" {
        return invalid(format!("Unknown context: {context}"));
    }
    let tx = conn.transaction()?;
    let at = now();
    insert_attempt(&tx, a, context, None, at)?;
    if context == "review" {
        for skill in &a.skill_ids {
            reschedule(&tx, skill, credit(a), at)?;
        }
    }
    tx.commit()?;
    Ok(())
}

/// SM-2 style spacing: 1 day, 4 days, then multiplied by the card's ease. A miss starts over.
fn reschedule(conn: &Connection, skill: &str, credit: f64, at: i64) -> Result<()> {
    let card: Option<(f64, f64, i64, i64)> = conn
        .query_row("SELECT interval_days, ease, repetitions, lapses FROM review_cards WHERE skill_id = ?1", [skill], |r| {
            Ok((r.get(0)?, r.get(1)?, r.get(2)?, r.get(3)?))
        })
        .optional()?;
    let (interval, ease, reps, lapses) = card.unwrap_or((1.0, 2.5, 0, 0));
    let passed = credit >= 0.6;
    let quality = if passed { 3.0 + 5.0 * (credit - 0.6) } else { 1.0 };
    let ease = (ease + 0.1 - (5.0 - quality) * (0.08 + (5.0 - quality) * 0.02)).max(1.3);
    let (interval, reps, lapses) = match (passed, reps) {
        (false, _) => (1.0, 0, lapses + 1),
        (true, 0) => (1.0, 1, lapses),
        (true, 1) => (4.0, 2, lapses),
        (true, n) => ((interval * ease).min(365.0), n + 1, lapses),
    };
    conn.execute(
        "INSERT INTO review_cards (skill_id, due_at, interval_days, ease, repetitions, lapses, last_review_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)
         ON CONFLICT (skill_id) DO UPDATE SET due_at = excluded.due_at, interval_days = excluded.interval_days, ease = excluded.ease,
           repetitions = excluded.repetitions, lapses = excluded.lapses, last_review_at = excluded.last_review_at",
        params![skill, at + (interval * DAY_MS as f64) as i64, interval, ease, reps, lapses, at],
    )?;
    Ok(())
}

/// The newest result for each curated exercise of a lesson.
#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ExerciseResult {
    pub exercise_id: String,
    pub correct: bool,
    pub hints_used: i64,
}

pub fn lesson_results(conn: &Connection, lesson_id: &str) -> Result<Vec<ExerciseResult>> {
    let mut stmt = conn.prepare(
        "SELECT exercise_id, correct, hints_used FROM attempts a WHERE id = (
           SELECT max(id) FROM attempts WHERE exercise_id = a.exercise_id AND context = 'lesson' AND generator_seed IS NULL)
         AND lesson_id = ?1 ORDER BY id",
    )?;
    let rows = stmt.query_map([lesson_id], |r| Ok(ExerciseResult { exercise_id: r.get(0)?, correct: r.get(1)?, hints_used: r.get(2)? }))?;
    Ok(rows.collect::<rusqlite::Result<_>>()?)
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct SkillState {
    pub skill_id: String,
    pub lesson_id: String,
    pub mastery: f64,
    pub evidence: i64,
    pub due_at: Option<i64>,
}

pub fn skills(conn: &Connection) -> Result<Vec<SkillState>> {
    let mut stmt = conn.prepare(
        "SELECT m.skill_id, m.lesson_id, m.mastery, m.evidence, c.due_at
         FROM skill_mastery m LEFT JOIN review_cards c USING (skill_id) ORDER BY m.skill_id",
    )?;
    let rows = stmt.query_map([], |r| {
        Ok(SkillState { skill_id: r.get(0)?, lesson_id: r.get(1)?, mastery: r.get(2)?, evidence: r.get(3)?, due_at: r.get(4)? })
    })?;
    Ok(rows.collect::<rusqlite::Result<_>>()?)
}

// ------------------------------------------------------------------- exams

#[derive(Debug, Deserialize)]
#[serde(rename_all = "camelCase")]
pub struct ExamSubmission {
    pub unit_id: String,
    pub seed: i64,
    pub time_limit_ms: Option<i64>,
    pub started_at: i64,
    pub score: f64,
    pub diagnosis: Value,
    pub items: Vec<Attempt>,
}

pub fn submit_exam(conn: &mut Connection, e: &ExamSubmission) -> Result<i64> {
    let tx = conn.transaction()?;
    let at = now();
    tx.execute(
        "INSERT INTO exam_attempts (unit_id, seed, time_limit_ms, started_at, submitted_at, score, diagnosis) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?7)",
        params![e.unit_id, e.seed, e.time_limit_ms, e.started_at, at, e.score, e.diagnosis.to_string()],
    )?;
    let id = tx.last_insert_rowid();
    for item in &e.items {
        insert_attempt(&tx, item, "exam", Some(id), at)?;
    }
    tx.commit()?;
    Ok(id)
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct ExamSummary {
    pub id: i64,
    pub unit_id: String,
    pub submitted_at: i64,
    pub score: f64,
}

pub fn exams(conn: &Connection) -> Result<Vec<ExamSummary>> {
    let mut stmt = conn.prepare(
        "SELECT id, unit_id, submitted_at, score FROM exam_attempts WHERE submitted_at IS NOT NULL ORDER BY submitted_at DESC, id DESC",
    )?;
    let rows = stmt.query_map([], |r| Ok(ExamSummary { id: r.get(0)?, unit_id: r.get(1)?, submitted_at: r.get(2)?, score: r.get(3)? }))?;
    Ok(rows.collect::<rusqlite::Result<_>>()?)
}

// --------------------------------------------------------- time and activity

pub fn start_session(conn: &Connection, kind: &str) -> Result<i64> {
    let at = now();
    conn.execute("INSERT INTO study_sessions (kind, started_at, ended_at) VALUES (?1, ?2, ?2)", params![kind, at])?;
    Ok(conn.last_insert_rowid())
}

/// Called now and then while studying, so a crash loses little time.
pub fn touch_session(conn: &Connection, id: i64) -> Result<()> {
    conn.execute("UPDATE study_sessions SET ended_at = max(started_at, ?2) WHERE id = ?1", params![id, now()])?;
    Ok(())
}

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct DayActivity {
    /// Local date, YYYY-MM-DD.
    pub day: String,
    pub answered: i64,
    pub correct: i64,
    pub minutes: f64,
}

pub fn activity(conn: &Connection, days: i64) -> Result<Vec<DayActivity>> {
    let since = now() - days * DAY_MS;
    let mut stmt = conn.prepare(
        "SELECT day, sum(answered), sum(correct), sum(ms) / 60000.0 FROM (
           SELECT date(created_at / 1000, 'unixepoch', 'localtime') AS day, 1 AS answered, correct, 0 AS ms FROM attempts WHERE created_at >= ?1
           UNION ALL
           SELECT date(started_at / 1000, 'unixepoch', 'localtime'), 0, 0, ended_at - started_at FROM study_sessions WHERE started_at >= ?1
         ) GROUP BY day ORDER BY day",
    )?;
    let rows = stmt.query_map([since], |r| Ok(DayActivity { day: r.get(0)?, answered: r.get(1)?, correct: r.get(2)?, minutes: r.get(3)? }))?;
    Ok(rows.collect::<rusqlite::Result<_>>()?)
}

// ------------------------------------------------------------------- notes

#[derive(Debug, Serialize)]
#[serde(rename_all = "camelCase")]
pub struct Note {
    pub id: i64,
    pub lesson_id: String,
    pub body: String,
    /// Set when the note marks a moment in a lecture.
    pub video_id: Option<String>,
    pub video_seconds: Option<f64>,
    pub created_at: i64,
    pub updated_at: i64,
}

pub fn notes(conn: &Connection, lesson_ids: &[String]) -> Result<Vec<Note>> {
    let marks = vec!["?"; lesson_ids.len()].join(",");
    let mut stmt = conn.prepare(&format!(
        "SELECT id, lesson_id, body, anchor_id, anchor_seconds, created_at, updated_at FROM notes
         WHERE lesson_id IN ({marks}) ORDER BY created_at DESC, id DESC"
    ))?;
    let rows = stmt.query_map(params_from_iter(lesson_ids), |r| {
        Ok(Note {
            id: r.get(0)?,
            lesson_id: r.get(1)?,
            body: r.get(2)?,
            video_id: r.get(3)?,
            video_seconds: r.get(4)?,
            created_at: r.get(5)?,
            updated_at: r.get(6)?,
        })
    })?;
    Ok(rows.collect::<rusqlite::Result<_>>()?)
}

fn note_body(body: &str) -> Result<&str> {
    match body.trim() {
        "" => invalid("A note cannot be empty."),
        text => Ok(text),
    }
}

pub fn add_note(conn: &Connection, lesson_id: &str, body: &str, video: Option<(&str, f64)>) -> Result<i64> {
    conn.execute(
        "INSERT INTO notes (lesson_id, body, anchor_kind, anchor_id, anchor_seconds, created_at, updated_at) VALUES (?1, ?2, ?3, ?4, ?5, ?6, ?6)",
        params![lesson_id, note_body(body)?, video.map(|_| "video"), video.map(|v| v.0), video.map(|v| v.1), now()],
    )?;
    Ok(conn.last_insert_rowid())
}

pub fn update_note(conn: &Connection, id: i64, body: &str) -> Result<()> {
    let changed =
        conn.execute("UPDATE notes SET body = ?2, updated_at = ?3 WHERE id = ?1", params![id, note_body(body)?, now()])?;
    if changed == 0 { invalid("That note no longer exists.") } else { Ok(()) }
}

pub fn delete_note(conn: &Connection, id: i64) -> Result<()> {
    conn.execute("DELETE FROM notes WHERE id = ?1", [id])?;
    Ok(())
}

// ----------------------------------------------------------- export / import

pub fn export(conn: &Connection) -> Result<Value> {
    let mut tables = Map::new();
    for table in TABLES {
        let mut stmt = conn.prepare(&format!("SELECT * FROM {table}"))?;
        let columns: Vec<String> = stmt.column_names().map(|c| c.to_string()).collect();
        let mut rows = stmt.query([])?;
        let mut out = Vec::new();
        while let Some(row) = rows.next()? {
            let mut obj = Map::new();
            for (i, column) in columns.iter().enumerate() {
                obj.insert(column.clone(), match row.get_ref(i)? {
                    ValueRef::Null => Value::Null,
                    ValueRef::Integer(n) => n.into(),
                    ValueRef::Real(x) => x.into(),
                    ValueRef::Text(t) => String::from_utf8_lossy(t).into_owned().into(),
                    ValueRef::Blob(_) => return invalid(format!("Unexpected binary data in {table}")),
                });
            }
            if !(*table == "settings" && obj["key"] == LOCAL_SETTING) {
                out.push(Value::Object(obj));
            }
        }
        tables.insert(table.to_string(), out.into());
    }
    Ok(serde_json::json!({
        "format": EXPORT_FORMAT,
        "schemaVersion": schema_version(conn)?,
        "exportedAt": now(),
        "tables": tables,
    }))
}

/// Replaces all student data. Any problem rolls everything back.
pub fn import(conn: &mut Connection, data: &Value) -> Result<()> {
    if data["format"] != EXPORT_FORMAT {
        return invalid("This file is not a Math Companion progress export.");
    }
    if data["schemaVersion"].as_u64() != Some(schema_version(conn)? as u64) {
        return invalid("This export comes from a different version of Math Companion.");
    }
    let tx = conn.transaction()?;
    for table in TABLES.iter().rev() {
        tx.execute(&format!("DELETE FROM {table} WHERE {}", if *table == "settings" { "key <> 'booksDir'" } else { "1" }), [])?;
    }
    for table in TABLES {
        let Some(rows) = data["tables"][table].as_array() else {
            return invalid(format!("The export is missing the {table} table."));
        };
        let known: Vec<String> =
            tx.prepare(&format!("SELECT * FROM {table} LIMIT 0"))?.column_names().map(|c| c.to_string()).collect();
        for row in rows {
            let Some(row) = row.as_object() else {
                return invalid(format!("The export has a malformed row in {table}."));
            };
            if *table == "settings" {
                let key = row.get("key").and_then(Value::as_str).unwrap_or_default();
                let value = row.get("value").and_then(Value::as_str).and_then(|v| serde_json::from_str(v).ok()).unwrap_or_default();
                if key == LOCAL_SETTING || !SETTINGS.contains(&key) || !valid_setting(key, &value) {
                    continue;
                }
            }
            // Column names go into SQL, so only names from the schema are accepted.
            if let Some(bad) = row.keys().find(|k| !known.contains(k)) {
                return invalid(format!("The export has an unknown column in {table}: {bad}"));
            }
            let columns: Vec<&str> = row.keys().map(String::as_str).collect();
            let values = row.values().map(to_sql).collect::<Result<Vec<_>>>()?;
            let marks = vec!["?"; columns.len()].join(",");
            tx.execute(&format!("INSERT INTO {table} ({}) VALUES ({marks})", columns.join(",")), params_from_iter(values))?;
        }
    }
    tx.commit()?;
    Ok(())
}

fn to_sql(v: &Value) -> Result<Sql> {
    Ok(match v {
        Value::Null => Sql::Null,
        Value::String(s) => Sql::Text(s.clone()),
        Value::Number(n) => match n.as_i64() {
            Some(i) => Sql::Integer(i),
            None => Sql::Real(n.as_f64().unwrap_or_default()),
        },
        _ => return invalid("The export contains a value of an unsupported type."),
    })
}

#[cfg(test)]
mod tests {
    use super::*;
    use serde_json::json;

    fn memory() -> Connection {
        let mut conn = Connection::open_in_memory().unwrap();
        prepare(&mut conn).unwrap();
        conn
    }

    fn seeded() -> Connection {
        let conn = memory();
        set_setting(&conn, "theme", &json!("light")).unwrap();
        set_setting(&conn, "booksDir", &json!("/books")).unwrap();
        open_lesson(&conn, "calc1.u1.squeeze", "calc1.u1").unwrap();
        add_note(&conn, "calc1.u1.squeeze", "sin x / x → 1", None).unwrap();
        conn.execute_batch(
            "INSERT INTO exam_attempts (id, unit_id, seed, started_at, submitted_at, score) VALUES (1, 'calc1.u1', 7, 1, 2, 0.8);
             INSERT INTO attempts (exercise_id, lesson_id, context, exam_attempt_id, answer, correct, duration_ms, created_at)
               VALUES ('e', 'calc1.u1.squeeze', 'exam', 1, '1', 1, 900, 2);
             INSERT INTO skill_mastery VALUES ('s', 'calc1.u1.squeeze', 0.5, 3, 2);
             INSERT INTO review_cards (skill_id, due_at, interval_days) VALUES ('s', 99, 1.0);",
        )
        .unwrap();
        conn
    }

    #[test]
    fn migrates_once_and_reopens() {
        let dir = tempfile::tempdir().unwrap();
        let path = dir.path().join("t.db");
        let conn = open(&path).unwrap();
        add_note(&conn, "algebra.u1.x", "kept", None).unwrap();
        drop(conn);
        let conn = open(&path).unwrap();
        assert_eq!(schema_version(&conn).unwrap(), MIGRATIONS.len());
        assert_eq!(notes(&conn, &["algebra.u1.x".into()]).unwrap()[0].body, "kept");
    }

    #[test]
    fn refuses_a_newer_database() {
        let mut conn = memory();
        conn.pragma_update(None, "user_version", 99).unwrap();
        assert!(prepare(&mut conn).unwrap_err().to_string().contains("newer version"));
    }

    fn attempt(correct: bool, hints_used: i64) -> Attempt {
        Attempt {
            exercise_id: "calc1.u1.squeeze.t1.1".into(),
            lesson_id: "calc1.u1.squeeze".into(),
            seed: None,
            answer: "1".into(),
            correct,
            hints_used,
            duration_ms: 1000,
            skill_ids: vec!["calc1.u1.squeeze.bound".into()],
        }
    }

    #[test]
    fn mastery_grows_with_unaided_answers_and_falls_with_misses() {
        let mut conn = memory();
        let level = |conn: &Connection| skills(conn).unwrap()[0].mastery;
        add_attempt(&mut conn, &attempt(true, 0), "lesson").unwrap();
        let first = level(&conn);
        for _ in 0..8 {
            add_attempt(&mut conn, &attempt(true, 0), "lesson").unwrap();
        }
        let high = level(&conn);
        assert!(first < 0.5 && high > 0.9 && high < 1.0);
        add_attempt(&mut conn, &attempt(true, 3), "lesson").unwrap();
        assert!(level(&conn) < high, "answers copied from the solution earn nothing");
        assert!(add_attempt(&mut conn, &attempt(true, 0), "exam").is_err());
        let r = lesson_results(&conn, "calc1.u1.squeeze").unwrap();
        assert_eq!((r.len(), r[0].correct, r[0].hints_used), (1, true, 3));
    }

    #[test]
    fn reviews_spread_out_after_success_and_restart_after_a_miss() {
        let mut conn = memory();
        open_lesson(&conn, "calc1.u1.squeeze", "calc1.u1").unwrap();
        advance_lesson(&mut conn, "calc1.u1.squeeze", 4, true, &["calc1.u1.squeeze.bound".into()]).unwrap();
        advance_lesson(&mut conn, "calc1.u1.squeeze", 2, false, &[]).unwrap();
        assert_eq!(progress(&conn).unwrap()[0].stage, 4);
        assert!(progress(&conn).unwrap()[0].completed_at.is_some());
        let interval = |conn: &Connection| conn.query_row("SELECT interval_days FROM review_cards", [], |r| r.get::<_, f64>(0)).unwrap();
        let mut seen = vec![];
        for _ in 0..4 {
            add_attempt(&mut conn, &attempt(true, 0), "review").unwrap();
            seen.push(interval(&conn));
        }
        assert_eq!(seen[..2], [1.0, 4.0]);
        assert!(seen[2] > 8.0 && seen[3] > 2.0 * seen[2]);
        add_attempt(&mut conn, &attempt(false, 0), "review").unwrap();
        assert_eq!(interval(&conn), 1.0);
        assert!(skills(&conn).unwrap()[0].due_at.unwrap() > now());
    }

    #[test]
    fn exams_are_saved_whole_or_not_at_all() {
        let mut conn = memory();
        let mut exam = ExamSubmission {
            unit_id: "calc1.u1".into(), seed: 5, time_limit_ms: None, started_at: 1, score: 0.5, diagnosis: json!([]),
            items: vec![attempt(true, 0), attempt(false, 0)],
        };
        submit_exam(&mut conn, &exam).unwrap();
        assert_eq!(exams(&conn).unwrap()[0].score, 0.5);
        exam.items[1].duration_ms = -1;
        assert!(submit_exam(&mut conn, &exam).is_err());
        assert_eq!(exams(&conn).unwrap().len(), 1);
        let day = &activity(&conn, 7).unwrap()[0];
        assert_eq!((day.answered, day.correct), (2, 1));
    }

    #[test]
    fn sessions_count_minutes() {
        let conn = memory();
        let id = start_session(&conn, "review").unwrap();
        conn.execute("UPDATE study_sessions SET started_at = started_at - 120000", []).unwrap();
        touch_session(&conn, id).unwrap();
        assert!((activity(&conn, 7).unwrap()[0].minutes - 2.0).abs() < 0.05);
        assert!(start_session(&conn, "nap").is_err());
    }

    #[test]
    fn export_covers_every_table() {
        let conn = memory();
        let mut stmt = conn
            .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name NOT LIKE 'sqlite_%' ORDER BY name")
            .unwrap();
        let mut actual: Vec<String> = stmt.query_map([], |r| r.get(0)).unwrap().map(|r| r.unwrap()).collect();
        let mut listed: Vec<String> = TABLES.iter().map(|t| t.to_string()).collect();
        actual.sort();
        listed.sort();
        assert_eq!(actual, listed);
    }

    #[test]
    fn settings_round_trip_and_reject_unknown_keys() {
        let conn = memory();
        set_setting(&conn, "theme", &json!("dark")).unwrap();
        set_setting(&conn, "theme", &json!("light")).unwrap();
        assert_eq!(setting(&conn, "theme").unwrap(), Some(json!("light")));
        assert_eq!(setting(&conn, "booksDir").unwrap(), None);
        for (key, value) in [("welcomeSeen", json!(true)), ("preferredSubject", json!("trig")), ("preferredSubject", json!("precalc")), ("autoCheckUpdates", json!(false))] {
            set_setting(&conn, key, &value).unwrap();
            assert_eq!(settings(&conn).unwrap()[key], value);
        }
        assert!(set_setting(&conn, "nope", &json!(1)).is_err());
        assert!(set_setting(&conn, "preferredSubject", &json!("physics")).is_err());
    }

    #[test]
    fn reopening_a_lesson_keeps_its_start_time() {
        let conn = memory();
        open_lesson(&conn, "trig.u2.asTc", "trig.u2").unwrap();
        conn.execute("UPDATE lesson_progress SET started_at = 5, last_opened_at = 5", []).unwrap();
        open_lesson(&conn, "trig.u2.asTc", "trig.u2").unwrap();
        let p = &progress(&conn).unwrap()[0];
        assert_eq!(p.started_at, 5);
        assert!(p.last_opened_at > 5);
        assert!(open_lesson(&conn, "trig.u2.asTc", "trig.u1").is_err());
    }

    #[test]
    fn notes_can_be_edited_and_deleted_but_not_emptied() {
        let conn = memory();
        let id = add_note(&conn, "a.u1.b", "  one ", Some(("PL_CALC1", 75.0))).unwrap();
        update_note(&conn, id, "two").unwrap();
        assert!(update_note(&conn, id, " \n").is_err());
        assert!(update_note(&conn, id + 1, "x").is_err());
        assert_eq!(notes(&conn, &["a.u1.b".into()]).unwrap()[0].body, "two");
        assert_eq!(notes(&conn, &["a.u1.b".into()]).unwrap()[0].video_seconds, Some(75.0));
        assert!(notes(&conn, &[]).unwrap().is_empty());
        delete_note(&conn, id).unwrap();
        assert!(notes(&conn, &["a.u1.b".into()]).unwrap().is_empty());
    }

    #[test]
    fn export_import_round_trip_keeps_local_folder() {
        let dump = export(&seeded()).unwrap();
        assert!(!dump.to_string().contains("/books"));
        let mut other = memory();
        set_setting(&other, "booksDir", &json!("/mine")).unwrap();
        add_note(&other, "x.u1.y", "replaced", None).unwrap();
        import(&mut other, &dump).unwrap();
        assert_eq!(export(&other).unwrap()["tables"], dump["tables"]);
        assert_eq!(setting(&other, "booksDir").unwrap(), Some(json!("/mine")));
    }

    #[test]
    fn import_leaves_out_an_unknown_starting_point() {
        let conn = memory();
        set_setting(&conn, "preferredSubject", &json!("precalc")).unwrap();
        let mut dump = export(&conn).unwrap();
        let mut other = memory();
        import(&mut other, &dump).unwrap();
        assert_eq!(setting(&other, "preferredSubject").unwrap(), Some(json!("precalc")));
        dump["tables"]["settings"][0]["value"] = json!("\"physics\"");
        import(&mut other, &dump).unwrap();
        assert_eq!(setting(&other, "preferredSubject").unwrap(), None);
    }

    #[test]
    fn a_bad_import_changes_nothing() {
        let good = export(&seeded()).unwrap();
        let mut cases = vec![json!({}), json!({"format": EXPORT_FORMAT, "schemaVersion": 99})];
        for (table, column, value) in
            [("attempts", "correct", json!(7)), ("notes", "x) --", json!(1)), ("attempts", "exam_attempt_id", json!(42))]
        {
            let mut bad = good.clone();
            bad["tables"][table][0][column] = value;
            cases.push(bad);
        }
        let mut missing = good.clone();
        missing["tables"].as_object_mut().unwrap().remove("notes");
        cases.push(missing);
        for bad in cases {
            let mut conn = seeded();
            let before = export(&conn).unwrap()["tables"].clone();
            assert!(import(&mut conn, &bad).is_err());
            assert_eq!(export(&conn).unwrap()["tables"], before);
        }
    }
}
