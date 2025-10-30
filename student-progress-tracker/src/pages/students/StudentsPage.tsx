import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

interface Student {
  id: number;
  name: string;
}

export default function StudentsPage() {
  const [students, setStudents] = useState<Student[]>([]);

  useEffect(() => {
    async function fetchStudentsData() {
      const response = await fetch('/api/students');
      const data = await response.json();
      setStudents(data);
    }
    fetchStudentsData();
  }, []);

  return (
    <div className="container mt-4">
      <h1>Students</h1>
      <div className="mb-3">
        <Link to="/students/new" className="btn btn-primary">Add New Student</Link>
      </div>
      <ul className="list-group">
        {students.map((student) => (
          <li key={student.id} className="list-group-item">
            <Link to={`/students/${student.id}`}>{student.name}</Link>
          </li>
        ))}
      </ul>
    </div>
  );
}
