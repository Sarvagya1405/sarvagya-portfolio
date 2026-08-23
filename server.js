const express = require("express");
const path = require("path");
const Database = require("better-sqlite3");

const app = express();
const PORT = process.env.PORT || 3000;
const db = new Database(path.join(__dirname, "data", "portfolio.db"));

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

app.use(express.json({ limit: "1mb" }));
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, "public")));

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

app.post("/api/contact", (req, res) => {
  const { name, email, subject = "", message } = req.body;
  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, message: "Please fill all required fields." });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return res.status(400).json({ ok: false, message: "Please enter a valid email address." });
  }
  const stmt = db.prepare(
    "INSERT INTO messages (name, email, subject, message) VALUES (?, ?, ?, ?)"
  );
  stmt.run(name.trim(), email.trim(), subject.trim(), message.trim());
  res.json({ ok: true, message: "Thanks! Your message has been received." });
});

app.get("/api/health", (req, res) => {
  res.json({ ok: true, service: "sarvagya-portfolio" });
});

app.get("/api/messages", (req, res) => {
  // Local-development/admin convenience endpoint.
  // Protect this endpoint with authentication before public production use.
  const rows = db.prepare("SELECT * FROM messages ORDER BY id DESC").all();
  res.json(rows);
});

app.use((req, res) => {
  res.sendFile(path.join(__dirname, "public", "index.html"));
});

app.listen(PORT, () => {
  console.log(`Sarvagya Portfolio running at http://localhost:${PORT}`);
});
