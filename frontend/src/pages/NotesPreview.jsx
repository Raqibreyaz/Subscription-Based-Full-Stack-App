import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import NoteCard from '../components/NoteCard';

const VITE_BASE_URL = import.meta.env.VITE_BASE_URL

export default function NotesPreview() {
  const [notes, setNotes] = useState([]);

  useEffect(() => {
    fetch(`${VITE_BASE_URL}/api/notes/free`)
      .then((r) => r.json())
      .then(setNotes)
      .catch(console.error);
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 py-16">
      <div className="mb-10">
        <h1 className="text-3xl font-bold text-text-primary">Free Notes</h1>
        <p className="mt-2 text-sm text-text-secondary">
          Preview a few notes from the collection. Subscribe to unlock
          everything.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {notes.map((note) => (
          <NoteCard key={note.id} note={note} />
        ))}
      </div>

      <div className="mt-10 text-center">
        <p className="text-sm text-text-muted mb-3">
          Want more? 5+ premium notes waiting for you.
        </p>
        <Link
          to="/pricing"
          className="inline-block px-5 py-2.5 rounded-lg text-sm font-medium bg-accent text-white hover:bg-accent-hover transition-all active:scale-[0.98]"
        >
          View Plans
        </Link>
      </div>
    </div>
  );
}
