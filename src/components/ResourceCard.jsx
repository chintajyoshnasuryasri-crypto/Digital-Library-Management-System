import { Link } from "react-router-dom";
import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

function ResourceCard({ book }) {
  const { addFavorite } =
    useContext(LibraryContext);

  return (
    <div className="book-card">
      <img
        src={book.image}
        alt={book.title}
      />

      <div className="book-content">
        <h3>{book.title}</h3>

        <p>{book.author}</p>

        <span className="category-badge">
          {book.category}
        </span>

        <br />
        <br />

        <button
          className="favorite-btn"
          onClick={() =>
            addFavorite(book)
          }
        >
          ❤️ Add Favorite
        </button>

        <Link
          className="details-btn"
          to={`/book/${book.id}`}
        >
          View Details
        </Link>
      </div>
    </div>
  );
}

export default ResourceCard;