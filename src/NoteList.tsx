// NoteList.tsx

import { type Note } from './types'; 

interface NoteListProps {
  notes: Note[];
  onDelete: (id: number) => void; 
}

function NoteList({ notes, onDelete }: NoteListProps) {
  return (
    <div>
      <h2>Notes</h2>
      <ul>
        {notes.map((note) => (
          <li key={note.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <span>{note.text}</span>
            <button 
              onClick={() => onDelete(note.id)}
              style={{ marginLeft: '10px', cursor: 'pointer' }}
            >
              delete
            </button>
          </li> 
        ))}
      </ul>
      {notes.length === 0 && <p>No notes added yet.</p>}
    </div>
  );
}

export default NoteList;