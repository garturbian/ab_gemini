import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';

interface Student {
  id: number;
  name: string;
}

interface Lesson {
  id: number;
  student_id: number;
  google_doc_link: string;
  notes: string;
  created_at: string;
}

interface Vocabulary {
  id: number;
  lesson_id: number;
  word: string;
  translation: string;
  next_review_date: string;
  ease_factor: number;
  interval: number;
  created_at: string;
}

export default function StudentDetailsPage() {
  const { id } = useParams<{ id: string }>();
  const studentId = parseInt(id || '', 10);
  const [student, setStudent] = useState<Student | null>(null);
  const [lessons, setLessons] = useState<Lesson[]>([]);
  const [newWord, setNewWord] = useState('');
  const [newTranslation, setNewTranslation] = useState('');
  const [selectedLessonId, setSelectedLessonId] = useState<number | null>(null);
  const [vocabularyForLesson, setVocabularyForLesson] = useState<Vocabulary[]>([]);

  useEffect(() => {
    const fetchData = async () => {
      // Fetch student data
      const studentResponse = await fetch(`/api/students/${studentId}`);
      if (studentResponse.ok) {
        const studentData = await studentResponse.json();
        setStudent(studentData);
      } else {
        setStudent(null);
      }

      // Fetch lessons data
      const lessonsResponse = await fetch(`/api/students/${studentId}/lessons`);
      if (lessonsResponse.ok) {
        const lessonsData = await lessonsResponse.json();
        setLessons(lessonsData);
      }
    };
    fetchData();
  }, [studentId]);

  if (!student) {
    return (
      <div className="container mt-4">
        <p>Student not found.</p>
        <Link to="/students" className="btn btn-primary">
          Back to Students
        </Link>
      </div>
    );
  }

  const handleAddVocabulary = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newTranslation.trim() || selectedLessonId === null) return;

    const response = await fetch(`/api/students/${studentId}/lessons/${selectedLessonId}/vocabulary`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ word: newWord, translation: newTranslation, next_review_date: new Date().toISOString().split('T')[0] }),
    });

    if (response.ok) {
      setNewWord('');
      setNewTranslation('');
      // Re-fetch vocabulary for the selected lesson to update the list
      const updatedVocabularyResponse = await fetch(`/api/students/${studentId}/lessons/${selectedLessonId}/vocabulary`);
      const updatedVocabulary = await updatedVocabularyResponse.json();
      setVocabularyForLesson(updatedVocabulary);
    } else {
      alert('Failed to add vocabulary');
    }
  };

  const handleLessonClick = async (lessonId: number) => {
    setSelectedLessonId(lessonId);
    const vocabularyResponse = await fetch(`/api/students/${studentId}/lessons/${lessonId}/vocabulary`);
    const vocabulary = await vocabularyResponse.json();
    setVocabularyForLesson(vocabulary);
  };

  return (
    <div className="container mt-4">
      <h1>{student.name}'s Progress</h1>
      <div className="card mb-4">
        <div className="card-body">
          <h5 className="card-title">Student Details</h5>
          <p>
            <strong>ID:</strong> {student.id}
          </p>
        </div>
      </div>

      <h2>Lessons</h2>
      {lessons.length > 0 ? (
        <ul className="list-group">
          {lessons.map((lesson) => (
            <li key={lesson.id} className="list-group-item">
              <p><strong>Lesson ID:</strong> {lesson.id}</p>
              <p><strong>Google Doc:</strong> <a href={lesson.google_doc_link} target="_blank" rel="noopener noreferrer">{lesson.google_doc_link}</a></p>
              <p><strong>Notes:</strong> {lesson.notes}</p>
              <p><strong>Date:</strong> {new Date(lesson.created_at).toLocaleDateString()}</p>
              <button className="btn btn-info btn-sm mt-2" onClick={() => handleLessonClick(lesson.id)}>View/Add Vocabulary</button>

              {selectedLessonId === lesson.id && (
                <div className="mt-3">
                  <h3>Vocabulary for this Lesson</h3>
                  {vocabularyForLesson.length > 0 ? (
                    <ul className="list-group mb-3">
                      {vocabularyForLesson.map((vocab) => (
                        <li key={vocab.id} className="list-group-item">
                          <strong>{vocab.word}</strong>: {vocab.translation}
                          <br />
                          <small>Next Review: {new Date(vocab.next_review_date).toLocaleDateString()}</small>
                        </li>
                      ))}
                    </ul>
                  ) : (
                    <p>No vocabulary added for this lesson yet.</p>
                  )}

                  <h4>Add New Vocabulary</h4>
                  <form onSubmit={handleAddVocabulary}>
                    <div className="mb-3">
                      <label htmlFor="word" className="form-label">Word</label>
                      <input
                        type="text"
                        className="form-control"
                        id="word"
                        value={newWord}
                        onChange={(e) => setNewWord(e.target.value)}
                        required
                      />
                    </div>
                    <div className="mb-3">
                      <label htmlFor="translation" className="form-label">Translation</label>
                      <input
                        type="text"
                        className="form-control"
                        id="translation"
                        value={newTranslation}
                        onChange={(e) => setNewTranslation(e.target.value)}
                        required
                      />
                    </div>
                    <button type="submit" className="btn btn-primary">Add Vocabulary</button>
                  </form>
                </div>
              )}
            </li>
          ))}
        </ul>
      ) : (
        <p>No lessons found for this student.</p>
      )}

      <Link to="/students" className="btn btn-primary mt-3">
        Back to Students
      </Link>
    </div>
  );
}
