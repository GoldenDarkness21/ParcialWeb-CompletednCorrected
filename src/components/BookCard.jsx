export default function BookCard({ book, onAdd }) {
  const title = book?.title || 'Sin título';
  const author = Array.isArray(book?.author_name) ? book.author_name[0] : (book?.author_name || 'Autor desconocido');
  const year = book?.first_publish_year ? String(book.first_publish_year) : 'Sin año';

  return (
    <div>
      <p><strong>Título:</strong> {title}</p>
      <p><strong>Autor:</strong> {author}</p>
      <p><strong>Año:</strong> {year}</p>
      <button onClick={() => onAdd({ title, author, year })}>Agregar a Lista</button>
    </div>
  );
}


