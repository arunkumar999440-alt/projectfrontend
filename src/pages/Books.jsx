import { useEffect, useState } from "react";
import BookCard from "../components/BookCard";
import api from "../services/api";

function Books() {

  const [books, setBooks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {

    async function fetchBooks() {
      try {
        const response = await api.get("/books");

        setBooks(response.data.books);

      } catch (error) {

        setError(
          error.response?.data?.message ||
          "Unable to load books"
        );

      } finally {
        setLoading(false);
      }
    }

    fetchBooks();

  }, []);

  if (loading) {
    return <p className="text-center mt-10">Loading books...</p>;
  }

  if (error) {
    return <p className="text-center text-red-600 mt-10">{error}</p>;
  }

  return (
    <div className="max-w-6xl mx-auto p-8">

      <h1 className="text-3xl font-bold text-blue-950">
        Available Books
      </h1>

      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6 mt-8">

        {books.length > 0 ? (

          books.map((book) => (
            <BookCard key={book._id} book={book} />
          ))

        ) : (

          <p className="text-gray-500">
            No books available.
          </p>

        )}

      </div>

    </div>
  );
}

export default Books;
