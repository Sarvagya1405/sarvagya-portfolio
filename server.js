const express = require("express");
const path = require("path");
const fs = require("fs");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;

// Create data directory automatically if it does not exist
const dataDir = path.join(__dirname, "data");

if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
}

// SQLite database
const db = new Database(path.join(dataDir, "portfolio.db"));

// Create messages table automatically
db.exec(`
  CREATE TABLE IF NOT EXISTS messages (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    subject TEXT,
    message TEXT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  )
`);

// Middleware
app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));

// Serve frontend files
app.use(express.static(path.join(__dirname, "public")));

// ===============================
// PROFILE API
// ===============================

app.get("/api/profile", (req, res) => {
  res.json({
    name: "Sarvagya Soham",
    title: "B.Tech CSE Student • Aspiring Software Developer",
    location: "Lucknow, Uttar Pradesh, India",
    email: "sarvagyasohammishra@gmail.com",
    phone: "+91 7007346166",
    github: "https://github.com/Sarvagya1405",
    linkedin: "https://www.linkedin.com/in/sarvagyasoham-mishra-27a319320/"
  });
});

// ===============================
// CONTACT FORM API
// ===============================

app.post("/api/contact", (req, res) => {
  const {
    name,
    email,
    subject = "",
    message
  } = req.body;

  // Required fields validation
  if (!name || !email || !message) {
    return res.status(400).json({
      ok: false,
      message: "Please fill all required fields."
    });
  }

  // Email validation
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

  if (!emailOk) {
    return res.status(400).json({
      ok: false,
      message: "Please enter a valid email address."
    });
  }

  // Save message to database
  const stmt = db.prepare(`
    INSERT INTO messages
    (name, email, subject, message)
    VALUES (?, ?, ?, ?)
  `);

  stmt.run(
    name.trim(),
    email.trim(),
    subject.trim(),
    message.trim()
  );

  res.json({
    ok: true,
    message: "Thanks! Your message has been received."
  });
});

// ===============================
// HEALTH CHECK
// ===============================

app.get("/api/health", (req, res) => {
  res.json({
    ok: true,
    service: "sarvagya-portfolio"
  });
});

// ===============================
// MESSAGES API
// ===============================

// Local-development/admin convenience endpoint.
// IMPORTANT:
// Protect this endpoint with authentication before
// using it publicly in production.

app.get("/api/messages", (req, res) => {
  const rows = db
    .prepare("SELECT * FROM messages ORDER BY id DESC")
    .all();

  res.json(rows);
});

// ===============================
// FRONTEND FALLBACK
// ===============================

app.use((req, res) => {
  res.sendFile(
    path.join(__dirname, "public", "index.html")
  );
});

// ===============================
// START SERVER
// ===============================

app.listen(PORT, () => {
  console.log(
    `Sarvagya Portfolio running on port ${PORT}`
  );
});