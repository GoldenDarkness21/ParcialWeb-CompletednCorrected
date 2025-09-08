export default function SearchBar({ query, onChangeQuery, onSubmit }) {
  function handleSubmit(e) {
    e.preventDefault();
    onSubmit();
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="text"
        placeholder="Buscar libro"
        value={query}
        onChange={(e) => onChangeQuery(e.target.value)}
      />
      <button type="submit">Buscar</button>
    </form>
  );
}


