import { Routes, Route } from "react-router-dom";
import { useContext } from "react";

import Navbar from "./components/Navbar";

import Home from "./pages/Home";
import Books from "./pages/Books";
import Categories from "./pages/Categories";
import Favorites from "./pages/Favorites";
import BookDetails from "./pages/BookDetails";

import { LibraryContext } from "./context/LibraryContext";

function App() {
  const { darkMode } =
    useContext(LibraryContext);

  return (
    <div className={darkMode ? "dark" : ""}>
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home />}
        />

        <Route
          path="/books"
          element={<Books />}
        />

        <Route
          path="/categories"
          element={<Categories />}
        />

        <Route
          path="/favorites"
          element={<Favorites />}
        />

        <Route
          path="/book/:id"
          element={<BookDetails />}
        />
      </Routes>
    </div>
  );
}

export default App;