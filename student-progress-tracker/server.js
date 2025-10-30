const express = require('express');
const cors = require('cors');
const db = require('./app/lib/db.js');

const app = express();
const port = 3001;

app.use(cors());
app.use(express.json());

app.get('/api/students', (req, res) => {
  const students = db.prepare('SELECT * FROM students').all();
  res.json(students);
});

app.post('/api/students', (req, res) => {
  const { name } = req.body;
  const result = db.prepare('INSERT INTO students (name) VALUES (?)').run(name);
  res.json({ id: result.lastInsertRowid, name });
});

app.get('/api/students/:id', (req, res) => {
  const studentId = parseInt(req.params.id, 10);
  const student = db.prepare('SELECT * FROM students WHERE id = ?').get(studentId);
  if (!student) {
    return res.status(404).send('Student not found');
  }
  res.json(student);
});

app.get('/api/students/:id/lessons', (req, res) => {
  const studentId = parseInt(req.params.id, 10);
  const lessons = db.prepare('SELECT * FROM lessons WHERE student_id = ?').all(studentId);
  res.json(lessons);
});

app.post('/api/students/:id/lessons', (req, res) => {
  const studentId = parseInt(req.params.id, 10);
  const { google_doc_link, notes } = req.body;
  const result = db.prepare('INSERT INTO lessons (student_id, google_doc_link, notes) VALUES (?, ?, ?)').run(studentId, google_doc_link, notes);
  res.json({ id: result.lastInsertRowid });
});

app.get('/api/students/:id/lessons/:lesson_id/vocabulary', (req, res) => {
  const lessonId = parseInt(req.params.lesson_id, 10);
  const vocabulary = db.prepare('SELECT * FROM vocabulary WHERE lesson_id = ?').all(lessonId);
  res.json(vocabulary);
});

app.post('/api/students/:id/lessons/:lesson_id/vocabulary', (req, res) => {
  const lessonId = parseInt(req.params.lesson_id, 10);
  const { word, translation, next_review_date } = req.body;
  const result = db.prepare('INSERT INTO vocabulary (lesson_id, word, translation, next_review_date) VALUES (?, ?, ?, ?)').run(lessonId, word, translation, next_review_date);
  res.json({ id: result.lastInsertRowid });
});

app.listen(port, () => {
  console.log(`Server is running on http://localhost:${port}`);
});
