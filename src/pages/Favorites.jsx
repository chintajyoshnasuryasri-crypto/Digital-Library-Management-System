import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

function Favorites() {
  const {
    favorites,
    removeFavorite,
  } = useContext(LibraryContext);

  return (
    <div className="page-container">
      <h1>❤️ Favorite Books</h1>

      {favorites.length === 0 ? (
        <p className="empty-message">
          No favorite books added yet.
        </p>
      ) : (
        <div className="books-grid">
          {favorites.map((book) => (
            <div
              key={book.id}
              className="book-card"
            >
              <img
                src={book.image}
                alt={book.title}
              />

              <div className="book-content">
                <h3>{book.title}</h3>

                <p>{book.author}</p>

                <button
                  onClick={() =>
                    removeFavorite(book.id)
                  }
                >
                  ❌ Remove
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default Favorites;