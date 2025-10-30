import React from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import StudentsPage from './pages/students/StudentsPage';
import StudentDetailsPage from './pages/students/[id]/StudentDetailsPage';
import NewStudentPage from './pages/students/new/NewStudentPage';

function App() {
  return (
    <Router>
      <nav>
        <ul>
          <li>
            <Link to="/">Home</Link>
          </li>
          <li>
            <Link to="/students">Students</Link>
          </li>
        </ul>
      </nav>
      <Routes>
        <Route path="/" element={<h1>Welcome to the Student Progress Tracker!</h1>} />
        <Route path="/students" element={<StudentsPage />} />
        <Route path="/students/:id" element={<StudentDetailsPage />} />
        <Route path="/students/new" element={<NewStudentPage />} />
      </Routes>
    </Router>
  );
}

export default App;
