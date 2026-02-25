const Database = require('better-sqlite3');
const path = require('path');
const bcrypt = require('bcryptjs');

const dbPath = path.join(__dirname, '../../data/loan_origination.db');

let db;

function getDatabase() {
  if (!db) {
    const fs = require('fs');
    const dataDir = path.join(__dirname, '../../data');
    if (!fs.existsSync(dataDir)) {
      fs.mkdirSync(dataDir, { recursive: true });
    }
    db = new Database(dbPath);
    db.pragma('journal_mode = WAL');
  }
  return db;
}

function initializeDatabase() {
  const db = getDatabase();

  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id TEXT PRIMARY KEY,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      first_name TEXT NOT NULL,
      last_name TEXT NOT NULL,
      role TEXT NOT NULL CHECK(role IN ('applicant', 'loan_officer', 'admin')),
      phone TEXT,
      address TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Loan applications table
  db.exec(`
    CREATE TABLE IF NOT EXISTS loan_applications (
      id TEXT PRIMARY KEY,
      applicant_id TEXT NOT NULL,
      loan_type TEXT NOT NULL CHECK(loan_type IN ('personal', 'home', 'auto')),
      amount REAL NOT NULL,
      term_months INTEGER NOT NULL,
      interest_rate REAL,
      purpose TEXT,
      status TEXT NOT NULL DEFAULT 'submitted' CHECK(status IN ('submitted', 'under_review', 'credit_check', 'approved', 'rejected', 'disbursed')),
      assigned_officer_id TEXT,
      credit_score INTEGER,
      monthly_income REAL,
      employment_status TEXT,
      employer_name TEXT,
      rejection_reason TEXT,
      approval_notes TEXT,
      disbursement_date DATETIME,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (applicant_id) REFERENCES users(id),
      FOREIGN KEY (assigned_officer_id) REFERENCES users(id)
    )
  `);

  // Loan documents table
  db.exec(`
    CREATE TABLE IF NOT EXISTS loan_documents (
      id TEXT PRIMARY KEY,
      loan_id TEXT NOT NULL,
      document_type TEXT NOT NULL,
      file_name TEXT NOT NULL,
      file_path TEXT NOT NULL,
      uploaded_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (loan_id) REFERENCES loan_applications(id)
    )
  `);

  // Loan status history table
  db.exec(`
    CREATE TABLE IF NOT EXISTS loan_status_history (
      id TEXT PRIMARY KEY,
      loan_id TEXT NOT NULL,
      previous_status TEXT,
      new_status TEXT NOT NULL,
      changed_by TEXT NOT NULL,
      notes TEXT,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (loan_id) REFERENCES loan_applications(id),
      FOREIGN KEY (changed_by) REFERENCES users(id)
    )
  `);

  // Create default admin user if not exists
  const adminExists = db.prepare('SELECT id FROM users WHERE email = ?').get('admin@loanapp.com');
  if (!adminExists) {
    const { v4: uuidv4 } = require('uuid');
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    db.prepare(`
      INSERT INTO users (id, email, password, first_name, last_name, role)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(uuidv4(), 'admin@loanapp.com', hashedPassword, 'System', 'Admin', 'admin');
    console.log('Default admin user created: admin@loanapp.com / admin123');
  }

  // Create default loan officer if not exists
  const officerExists = db.prepare('SELECT id FROM users WHERE email = ?').get('officer@loanapp.com');
  if (!officerExists) {
    const { v4: uuidv4 } = require('uuid');
    const hashedPassword = bcrypt.hashSync('officer123', 10);
    db.prepare(`
      INSERT INTO users (id, email, password, first_name, last_name, role)
      VALUES (?, ?, ?, ?, ?, ?)
    `).run(uuidv4(), 'officer@loanapp.com', hashedPassword, 'John', 'Officer', 'loan_officer');
    console.log('Default loan officer created: officer@loanapp.com / officer123');
  }

  console.log('Database initialized successfully');
}

module.exports = { getDatabase, initializeDatabase };
