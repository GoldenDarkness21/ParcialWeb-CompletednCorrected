import { useState } from 'react';

export default function SavedBook({ book, onUpdate, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [status, setStatus] = useState(book.status || 'Pendiente');
  const [notes, setNotes] = useState(book.notes || '');

  function handleSave() {
    onUpdate({ ...book, status, notes });
    setIsEditing(false);
  }

  return (
    <div>
      <p><strong>{book.title}</strong> — {book.author} ({book.year})</p>

      <label>
        Estado:
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          disabled={!isEditing}
        >
          <option>Pendiente</option>
          <option>Leyendo</option>
          <option>Terminado</option>
        </select>
      </label>

      <div>
        <label>
          Notas:
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            disabled={!isEditing}
          />
        </label>
      </div>

      {!isEditing ? (
        <button onClick={() => setIsEditing(true)}>Editar</button>
      ) : (
        <button onClick={handleSave}>Guardar</button>
      )}
      <button onClick={onDelete}>Eliminar</button>
    </div>
  );
}


