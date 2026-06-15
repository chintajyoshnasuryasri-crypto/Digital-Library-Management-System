import { useParams } from "react-router-dom";
import { useContext, useState } from "react";
import useBooks from "../hooks/useBooks";
import { LibraryContext } from "../context/LibraryContext";

function BookDetails() {
  const { id } = useParams();
  const { books } = useBooks();

  const {
    progress,
    setProgress,
    notes,
    setNotes,
    ratings,
    setRatings,
  } = useContext(LibraryContext);

  const book = books.find(
    (b) => b.id === Number(id)
  );

  const [page, setPage] = useState(
    progress[id] || 1
  );

  const [note, setNote] = useState(
    notes[id] || ""
  );

  const [rating, setRating] = useState(
    ratings[id] || 0
  );

  if (!book) {
    return <h2>Book Not Found</h2>;
  }

  const saveProgress = () => {
    setProgress({
      ...progress,
      [id]: page,
    });
  };

  const saveNote = () => {
    setNotes({
      ...notes,
      [id]: note,
    });
  };

  const saveRating = (value) => {
    setRating(value);

    setRatings({
      ...ratings,
      [id]: value,
    });
  };

  const speakBook = () => {
    const speech =
      new SpeechSynthesisUtterance(
        book.description
      );

    window.speechSynthesis.speak(
      speech
    );
  };

  return (
    <div className="page-container">
      <h1>{book.title}</h1>

      <img
        src={book.image}
        alt={book.title}
        style={{
          width: "300px",
          borderRadius: "10px",
          marginTop: "20px",
        }}
      />

      <h3 style={{ marginTop: "20px" }}>
        Author: {book.author}
      </h3>

      <p>
        Category: {book.category}
      </p>

      <p style={{ marginTop: "20px" }}>
        {book.description}
      </p>

      <hr />

      <h2>📖 Reading Progress</h2>

      <input
        type="number"
        value={page}
        min="1"
        onChange={(e) =>
          setPage(e.target.value)
        }
      />

      <button
        onClick={saveProgress}
        style={{
          marginLeft: "10px",
        }}
      >
        Save Progress
      </button>

      <p>
        Last Saved Page:
        {progress[id] || 0}
      </p>

      <hr />

      <h2>⭐ Rate This Book</h2>

      <select
        value={rating}
        onChange={(e) =>
          saveRating(
            Number(e.target.value)
          )
        }
      >
        <option value="0">
          Select Rating
        </option>
        <option value="1">1 ⭐</option>
        <option value="2">2 ⭐</option>
        <option value="3">3 ⭐</option>
        <option value="4">4 ⭐</option>
        <option value="5">5 ⭐</option>
      </select>

      <p>
        Current Rating:
        {ratings[id] || "Not Rated"}
      </p>

      <hr />

      <h2>📝 Personal Notes</h2>

      <textarea
        rows="5"
        cols="50"
        value={note}
        onChange={(e) =>
          setNote(e.target.value)
        }
      />

      <br />

      <button
        onClick={saveNote}
      >
        Save Notes
      </button>

      <p>
        Saved Note:
        {notes[id] || "No Notes Yet"}
      </p>

      <hr />

      <button
        onClick={speakBook}
      >
        🎙️ Listen To Description
      </button>
    </div>
  );
}

export default BookDetails;