import Database from 'better-sqlite3';

export const db = new Database('cabinet.db');

db.exec(`
  CREATE TABLE IF NOT EXISTS profile (
    id INTEGER PRIMARY KEY CHECK (id = 1),
    name TEXT NOT NULL,
    birth_date TEXT NOT NULL,
    interests TEXT NOT NULL
  )
`);
