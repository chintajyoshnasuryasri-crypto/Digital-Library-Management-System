import { useState } from "react";

import SearchBar from "../components/SearchBar";
import ResourceCard from "../components/ResourceCard";
import LoadingSpinner from "../components/LoadingSpinner";
import ErrorMessage from "../components/ErrorMessage";

import useBooks from "../hooks/useBooks";

function Books() {
  const { books, loading, error } = useBooks();

  const [search, setSearch] = useState("");

  const filteredBooks = books.filter((book) =>
    book.title.toLowerCase().includes(search.toLowerCase())
  );

  if (loading) {
    return <LoadingSpinner />;
  }

  if (error) {
    return <ErrorMessage message={error} />;
  }

  return (
    <div style={{ padding: "20px" }}>
      <h1 style={{ textAlign: "center", marginBottom: "20px" }}>
        📚 Library Books
      </h1>

      <div style={{ textAlign: "center" }}>
        <SearchBar
          search={search}
          setSearch={setSearch}
        />
      </div>

      <div className="books-grid">
        {filteredBooks.map((book) => (
          <ResourceCard
            key={book.id}
            book={book}
          />
        ))}
      </div>
    </div>
  );
}

export default Books;