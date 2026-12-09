
import { useEffect, useState } from "react";
import api from "../services/api";

function Dashboard() {
  const [books, setBooks] = useState([]);
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const [form, setForm] = useState({
    title: "",
    author: "",
    isbn: "",
    category: "",
    description: "",
    image: "",
    copies: 1
  });

  const fetchDashboard = async () => {
    try {
      setLoading(true);
      setError("");

      const [userResponse, booksResponse] = await Promise.all([
        api.get("/auth/me"),
        api.get("/books")
      ]);

      setUser(userResponse.data.user);
      setBooks(booksResponse.data.books || []);

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to load dashboard"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;

    setForm({
      ...form,
      [name]: value
    });
  };

  const handleAddBook = async (e) => {
    e.preventDefault();

    try {
      setMessage("");
      setError("");

      const bookData = {
        ...form,
        copies: Number(form.copies)
      };

      const response = await api.post("/books", bookData);

      setMessage(response.data.message);

      setForm({
        title: "",
        author: "",
        isbn: "",
        category: "",
        description: "",
        image: "",
        copies: 1
      });

      await fetchDashboard();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to add book"
      );
    }
  };

  const handleDeleteBook = async (id) => {
    const confirmDelete = window.confirm(
      "Are you sure you want to delete this book?"
    );

    if (!confirmDelete) return;

    try {
      setMessage("");
      setError("");

      const response = await api.delete(`/books/${id}`);

      setMessage(response.data.message);

      await fetchDashboard();

    } catch (err) {
      setError(
        err.response?.data?.message ||
        "Unable to delete book"
      );
    }
  };

  if (loading) {
    return (
      <p className="text-center mt-10">
        Loading dashboard...
      </p>
    );
  }

  if (error && !user) {
    return (
      <p className="text-center text-red-600 mt-10">
        {error}
      </p>
    );
  }

  return (
    <div className="max-w-6xl mx-auto p-6">

      <h1 className="text-3xl font-bold text-blue-950">
        Library Dashboard
      </h1>

      <p className="text-gray-500 mt-2">
        Welcome, {user?.name}
      </p>

      {/* Statistics */}

      <div className="grid md:grid-cols-3 gap-5 mt-8">

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500">Total Books</p>
          <h2 className="text-3xl font-bold text-blue-700">
            {books.length}
          </h2>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500">Total Copies</p>
          <h2 className="text-3xl font-bold text-green-600">
            {books.reduce(
              (total, book) => total + book.copies, 0
            )}
          </h2>
        </div>

        <div className="bg-white shadow rounded-xl p-6">
          <p className="text-gray-500">Available Copies</p>
          <h2 className="text-3xl font-bold text-purple-600">
            {books.reduce(
              (total, book) => total + book.availableCopies, 0
            )}
          </h2>
        </div>

      </div>

      {message && (
        <p className="bg-green-100 text-green-700 p-3 rounded mt-6">
          {message}
        </p>
      )}

      {error && (
        <p className="bg-red-100 text-red-700 p-3 rounded mt-6">
          {error}
        </p>
      )}

      {/* Admin Book Management */}

      {user?.role === "admin" ? (

        <div className="mt-10">

          <h2 className="text-2xl font-bold mb-5">
            Add New Book
          </h2>

          <form
            onSubmit={handleAddBook}
            className="bg-white shadow rounded-xl p-6 grid md:grid-cols-2 gap-4"
          >

            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Book Title"
              className="border p-3 rounded"
              required
            />

            <input
              name="author"
              value={form.author}
              onChange={handleChange}
              placeholder="Author"
              className="border p-3 rounded"
              required
            />

            <input
              name="isbn"
              value={form.isbn}
              onChange={handleChange}
              placeholder="ISBN"
              className="border p-3 rounded"
              required
            />

            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              className="border p-3 rounded"
              required
            />

            <input
              name="copies"
              type="number"
              min="1"
              value={form.copies}
              onChange={handleChange}
              placeholder="Number of Copies"
              className="border p-3 rounded"
              required
            />

            <input
              name="image"
              value={form.image}
              onChange={handleChange}
              placeholder="Image URL (optional)"
              className="border p-3 rounded"
            />

            <textarea
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Book Description"
              className="border p-3 rounded md:col-span-2"
            />

            <button
              type="submit"
              className="bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 md:col-span-2"
            >
              Add Book
            </button>

          </form>

        </div>

      ) : (
        <p className="mt-8 text-orange-600">
          You have member access. Only an admin can add or delete books.
        </p>
      )}

      {/* Book List */}

      <div className="mt-12">

        <h2 className="text-2xl font-bold mb-5">
          Manage Books
        </h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-5">

          {books.map((book) => (

            <div
              key={book._id}
              className="bg-white shadow rounded-xl p-5"
            >

              <h3 className="text-xl font-bold">
                {book.title}
              </h3>

              <p className="text-gray-500 mt-1">
                {book.author}
              </p>

              <p className="text-sm mt-2">
                ISBN: {book.isbn}
              </p>

              <p className="text-sm">
                Category: {book.category}
              </p>

              <p className="text-sm mt-2">
                Copies: {book.copies}
              </p>

              <p className="text-green-600 text-sm">
                Available: {book.availableCopies}
              </p>

              {user?.role === "admin" && (
                <button
                  onClick={() => handleDeleteBook(book._id)}
                  className="bg-red-600 text-white px-4 py-2 rounded mt-4 hover:bg-red-700"
                >
                  Delete Book
                </button>
              )}

            </div>

          ))}

        </div>

        {books.length === 0 && (
          <p className="text-gray-500">
            No books available. Add your first book!
          </p>
        )}

      </div>

    </div>
  );
}

export default Dashboard;
