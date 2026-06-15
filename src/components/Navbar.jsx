import { Link } from "react-router-dom";
import { useContext } from "react";
import { LibraryContext } from "../context/LibraryContext";

function Navbar() {
  const {
    darkMode,
    setDarkMode,
  } = useContext(LibraryContext);

  return (
    <nav className="navbar">
      <h2 className="logo">
        📚 Digital Library
      </h2>

      <div className="links">
        <Link to="/">Home</Link>
        <Link to="/books">Books</Link>
        <Link to="/categories">
          Categories
        </Link>
        <Link to="/favorites">
          Favorites
        </Link>

        <button
          onClick={() =>
            setDarkMode(!darkMode)
          }
          style={{
            marginLeft: "15px",
            cursor: "pointer",
          }}
        >
          {darkMode
            ? "☀️ Light"
            : "🌙 Dark"}
        </button>
      </div>
    </nav>
  );
}

export default Navbar;