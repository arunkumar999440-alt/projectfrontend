import { useState } from "react";
import { Link } from "react-router-dom";

function BookCard({ book }) {
  const [imageFailed, setImageFailed] = useState(false);
  const coverUrl = book.image || (book.isbn
    ? `https://covers.openlibrary.org/b/isbn/${encodeURIComponent(book.isbn)}-M.jpg?default=false`
    : "");
  const availableCopies = book.availableQuantity ?? book.availableCopies ?? 0;

  return (
    <Link to={`/books/${book._id}`} className="group bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:-translate-y-1 hover:shadow-lg transition">

      {coverUrl && !imageFailed ? (
        <img
          src={coverUrl}
          alt={book.title}
          className="w-full h-52 object-contain"
          loading="lazy"
          onError={() => setImageFailed(true)}
        />
      ) : (
        <div className="flex h-52 w-full items-center justify-center rounded-lg bg-gradient-to-br from-blue-950 to-blue-700 p-6 text-center text-white">
          <div className="rounded border border-white/40 p-4">
            <span className="text-3xl">Library</span>
            <p className="mt-2 text-sm text-blue-100">{book.title}</p>
          </div>
        </div>
      )}

      <h2 className="text-xl font-bold mt-3">
        {book.title}
      </h2>

      <p className="text-gray-500">
        {book.author}
      </p>

      <p className="text-sm text-gray-500 mt-2">
        {book.category}
      </p>

      <p className="text-green-600 font-semibold mt-2">
        {availableCopies > 0
          ? `${availableCopies} Copies Available`
          : "Out of Stock"}
      </p>

    </Link>
  );
}

export default BookCard;
