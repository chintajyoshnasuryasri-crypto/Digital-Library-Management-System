import { createContext, useState, useEffect } from "react";

export const LibraryContext = createContext();

export const LibraryProvider = ({ children }) => {
  const [favorites, setFavorites] = useState(
    JSON.parse(localStorage.getItem("favorites")) || []
  );

  const [darkMode, setDarkMode] = useState(
    JSON.parse(localStorage.getItem("darkMode")) || false
  );

  const [progress, setProgress] = useState(
    JSON.parse(localStorage.getItem("progress")) || {}
  );

  const [notes, setNotes] = useState(
    JSON.parse(localStorage.getItem("notes")) || {}
  );

  const [ratings, setRatings] = useState(
    JSON.parse(localStorage.getItem("ratings")) || {}
  );

  useEffect(() => {
    localStorage.setItem(
      "favorites",
      JSON.stringify(favorites)
    );
  }, [favorites]);

  useEffect(() => {
    localStorage.setItem(
      "darkMode",
      JSON.stringify(darkMode)
    );
  }, [darkMode]);

  useEffect(() => {
    localStorage.setItem(
      "progress",
      JSON.stringify(progress)
    );
  }, [progress]);

  useEffect(() => {
    localStorage.setItem(
      "notes",
      JSON.stringify(notes)
    );
  }, [notes]);

  useEffect(() => {
    localStorage.setItem(
      "ratings",
      JSON.stringify(ratings)
    );
  }, [ratings]);

  const addFavorite = (book) => {
    if (
      !favorites.find(
        (fav) => fav.id === book.id
      )
    ) {
      setFavorites([...favorites, book]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(
      favorites.filter(
        (book) => book.id !== id
      )
    );
  };

  return (
    <LibraryContext.Provider
      value={{
        favorites,
        addFavorite,
        removeFavorite,
        darkMode,
        setDarkMode,
        progress,
        setProgress,
        notes,
        setNotes,
        ratings,
        setRatings,
      }}
    >
      {children}
    </LibraryContext.Provider>
  );
};