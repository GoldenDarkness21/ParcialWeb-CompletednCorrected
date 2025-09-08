
import { useEffect, useState } from 'react';
import SearchBar from './components/SearchBar.jsx';
import BookCard from './components/BookCard.jsx';
import SavedList from './components/SavedList.jsx';

export default function App() {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState([]);

  useEffect(() => {
    const raw = localStorage.getItem('savedBooks');
    if (raw) {
      try {
        setSaved(JSON.parse(raw));
      } catch {
        setSaved([]);
      }
    }
  }, []);

  useEffect(() => {
    localStorage.setItem('savedBooks', JSON.stringify(saved));
  }, [saved]);

  async function fetchBooks() {
    if (!query || query.trim() === '') {
      setResults([]);
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const res = await fetch(`https://openlibrary.org/search.json?q=${encodeURIComponent(query)}&limit=10`);
      if (!res.ok) throw new Error('Error al consultar la API');
      const data = await res.json();
      const docs = Array.isArray(data?.docs) ? data.docs : [];
      setResults(docs);
    } catch (err) {
      setError(err.message || 'Error desconocido');
    } finally {
      setIsLoading(false);
    }
  }

  function handleAddToSaved(minBook) {
    const exists = saved.some((b) => b.title === minBook.title && b.author === minBook.author && b.year === minBook.year);
    if (exists) return;
    setSaved((prev) => [...prev, { ...minBook, status: 'Pendiente', notes: '' }]);
  }

  function handleUpdateSaved(index, updated) {
    setSaved((prev) => prev.map((b, i) => (i === index ? updated : b)));
  }

  function handleDeleteSaved(index) {
    setSaved((prev) => prev.filter((_, i) => i !== index));
  }

  return (
    <div>
      <SearchBar query={query} onChangeQuery={setQuery} onSubmit={fetchBooks} />
      {isLoading && <p>Cargando...</p>}
      {error && <p>Ocurrió un error: {error}</p>}
      {!isLoading && !error && results.length === 0 && query.trim() !== '' && (
        <p>No hay resultados.</p>
      )}
      {results && results.map((bk, idx) => (
        <BookCard key={idx} book={bk} onAdd={handleAddToSaved} />
      ))}
      <h3>Guardados</h3>
      <SavedList
        items={saved}
        onUpdateItem={handleUpdateSaved}
        onDeleteItem={handleDeleteSaved}
      />
    </div>
  );
}

