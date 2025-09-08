import SavedBook from './SavedBook.jsx';

export default function SavedList({ items, onUpdateItem, onDeleteItem }) {
  if (!items || items.length === 0) {
    return <p>No hay libros guardados.</p>;
  }

  return (
    <div>
      {items.map((book, idx) => (
        <SavedBook
          key={idx}
          book={book}
          onUpdate={(updated) => onUpdateItem(idx, updated)}
          onDelete={() => onDeleteItem(idx)}
        />
      ))}
    </div>
  );
}


