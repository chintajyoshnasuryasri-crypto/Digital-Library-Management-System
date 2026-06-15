import { useEffect, useState } from "react";
import { fetchBooks } from "../services/api";

function useBooks() {
  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchBooks()
      .then((data) => setBooks(data))
      .catch(() => setError("Failed to load books"))
      .finally(() => setLoading(false));
  }, []);

  return { books, loading, error };
}

export default useBooks;