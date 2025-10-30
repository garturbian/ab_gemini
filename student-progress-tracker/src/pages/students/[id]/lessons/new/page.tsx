'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function NewLessonPage({ params }: { params: { id: string } }) {
  const [googleDocLink, setGoogleDocLink] = useState('');
  const [notes, setNotes] = useState('');
  const router = useRouter();
  const studentId = params.id;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    const response = await fetch(`/api/students/${studentId}/lessons`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ google_doc_link: googleDocLink, notes }),
    });

    if (response.ok) {
      router.push(`/students/${studentId}`);
    } else {
      alert('Failed to add lesson');
    }
  };

  return (
    <div className="container mt-4">
      <h1>Add a New Lesson</h1>
      <form onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="googleDocLink" className="form-label">Google Doc Link</label>
          <input
            type="url"
            className="form-control"
            id="googleDocLink"
            value={googleDocLink}
            onChange={(e) => setGoogleDocLink(e.target.value)}
          />
        </div>
        <div className="mb-3">
          <label htmlFor="notes" className="form-label">Notes</label>
          <textarea
            className="form-control"
            id="notes"
            rows={3}
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
          ></textarea>
        </div>
        <button type="submit" className="btn btn-primary">Add Lesson</button>
      </form>
    </div>
  );
}
