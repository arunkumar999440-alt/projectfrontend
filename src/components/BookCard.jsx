
function BookCard({ book }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-4 hover:shadow-xl">

      <img
        src={book.image}
        alt={book.title}
        className="w-full h-52 object-contain"
      />

      <h2 className="text-xl font-bold mt-3">
        {book.title}
      </h2>

      <p className="text-gray-500">
        {book.author}
      </p>

      <p className="text-green-600 font-semibold mt-2">
        {book.availableCopies > 0 ? "Available" : "Out of Stock"}
      </p>

    </div>
  );
}

export default BookCard;
