const sqlite3 = require("sqlite3").verbose();

const db = new sqlite3.Database("./students.db", (error) => {
  if (error) {
    console.error("Database connection failed:", error.message);
  } else {
    console.log("SQLite database connected successfully.");
  }
});

db.run(`
  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL UNIQUE,
    course TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

module.exports = db;