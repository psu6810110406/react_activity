// App.tsx

import { useState, useEffect } from 'react';
import { type Note } from './types'; 
import NoteForm from './NoteForm';
import NoteList from './NoteList';

// ฟังก์ชัน helper สำหรับ Lazy Initialization
const initializeNotes = (): Note[] => {
  const saved = localStorage.getItem('notes');
  if (saved) {
    return JSON.parse(saved) as Note[]; 
  }
  return [];
};

function App() {
  const [notes, setNotes] = useState<Note[]>(initializeNotes); 

  const deleteNote = (id: number) => {
    setNotes(prevNotes => prevNotes.filter(note => note.id !== id));
  };

  const addNote = (text: string) => {
    const newNote: Note = {
      id: Date.now(),
      text: text,
    };
    setNotes((prevNotes) => [...prevNotes, newNote]);
  };

  useEffect(() => {
    localStorage.setItem('notes', JSON.stringify(notes));
  }, [notes]);

  
  return (
    <div>
      <h1>My TypeScript Notes App</h1>
      <NoteForm onAdd={addNote} />
      <NoteList notes={notes} onDelete={deleteNote} /> 
    </div>
  );
}

export default App;