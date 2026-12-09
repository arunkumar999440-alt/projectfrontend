import { Link } from "react-router-dom";

function BookCard({ book }) {
  return (
    <Link to={`/books/${book._id}`} className="group bg-white rounded-xl border border-slate-100 shadow-sm p-4 hover:-translate-y-1 hover:shadow-lg transition">

      {book.image ? (
        <img
          src={book.image}
          alt={book.title}
          className="w-full h-52 object-contain"
        />
      ) : (
        <div className="w-full h-52 bg-blue-50 flex items-center justify-center rounded-lg">
          <span className="text-5xl">📚</span>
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
        {book.availableCopies > 0
          ? `${book.availableCopies} Copies Available`
          : "Out of Stock"}
      </p>

    </Link>
  );
}

export default BookCard;
