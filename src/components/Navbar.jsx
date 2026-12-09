
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

function Navbar() {
  return (
    <nav className="bg-blue-950 text-white p-4">
      <div className="max-w-6xl mx-auto flex justify-between items-center">

        <Link to="/" className="flex items-center gap-2 text-2xl font-bold">
          <BookOpen />
          Library
        </Link>

        <div className="flex items-center gap-6">

          <Link to="/">Home</Link>

          <Link to="/books">Books</Link>

          <Link to="/dashboard">Dashboard</Link>

          <Link
            to="/login"
            className="bg-blue-600 px-4 py-2 rounded-lg"
          >
            Login
          </Link>

        </div>
      </div>
    </nav>
  );
}

export default Navbar;
