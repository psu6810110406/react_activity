// NoteForm.tsx

import { useState, type FormEvent, type ChangeEvent } from 'react';

interface NoteFormProps {
  onAdd: (text: string) => void;
}

function NoteForm({ onAdd }: NoteFormProps) {
  const [noteText, setNoteText] = useState('');

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (noteText.trim()) {
      onAdd(noteText.trim());
      setNoteText('');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        value={noteText}
        onChange={(e: ChangeEvent<HTMLInputElement>) => setNoteText(e.target.value)}
        placeholder="Type a new note..."
      />
      <button type="submit">Add Note</button>
    </form>
  );
}

export default NoteForm;