
import { Link } from "react-router-dom";
import { BookOpen } from "lucide-react";

function Home() {
  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-blue-50 px-5">

      <div className="text-center max-w-2xl">

        <BookOpen size={60} className="mx-auto text-blue-700" />

        <h1 className="text-5xl font-bold text-blue-950 mt-5">
          Welcome to Our Library
        </h1>

        <p className="text-gray-600 mt-5 text-lg">
          Explore thousands of books and discover your
          next favourite story.
        </p>

        <div className="flex justify-center gap-4 mt-8">

          <Link
            to="/books"
            className="bg-blue-700 text-white px-6 py-3 rounded-lg hover:bg-blue-800"
          >
            Explore Books
          </Link>

          <Link
            to="/register"
            className="border border-blue-700 text-blue-700 px-6 py-3 rounded-lg"
          >
            Get Started
          </Link>

        </div>

      </div>
    </div>
  );
}

export default Home;
