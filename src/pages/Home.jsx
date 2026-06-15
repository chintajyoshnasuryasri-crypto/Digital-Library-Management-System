import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

function Home() {
  const {
    favorites,
    progress,
  } = useContext(LibraryContext);

  const booksRead =
    Object.keys(progress).length;

  return (
    <div className="home">
      <h1>
        📚 Digital Library Management
        System
      </h1>

      <p>
        Browse books, manage favorites,
        track reading progress and explore
        categories.
      </p>

      <div className="stats">
        <div className="stat-card">
          <h2>6</h2>
          <p>Total Books</p>
        </div>

        <div className="stat-card">
          <h2>2</h2>
          <p>Categories</p>
        </div>

        <div className="stat-card">
          <h2>{favorites.length}</h2>
          <p>Favorites</p>
        </div>

        <div className="stat-card">
          <h2>{booksRead}</h2>
          <p>Books Opened</p>
        </div>
      </div>

      <h2
        style={{
          marginTop: "40px",
        }}
      >
        📖 Continue Reading
      </h2>

      {booksRead === 0 ? (
        <p>No books opened yet.</p>
      ) : (
        Object.entries(progress).map(
          ([bookId, page]) => (
            <div key={bookId}>
              Book #{bookId} — Last Page:
              {page}
            </div>
          )
        )
      )}
    </div>
  );
}

export default Home;