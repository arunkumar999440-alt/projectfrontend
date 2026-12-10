
import { Link, NavLink, useNavigate } from "react-router-dom";
import { BookOpen, Menu, X } from "lucide-react";
import { useState } from "react";
import { useAuth } from "../context/AuthContext";

function Navbar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = async () => {
    try {
      await logout();
      navigate("/login");
    } finally {
      setOpen(false);
    }
  };

  const linkClass = ({ isActive }) =>
    `text-sm font-semibold transition ${isActive ? "text-white" : "text-slate-300 hover:text-white"}`;

  return (
    <nav className="sticky top-0 z-40 border-b border-white/10 bg-blue-950 text-white">
      <div className="max-w-6xl mx-auto flex justify-between items-center">
        <Link to="/" className="flex items-center gap-2 px-4 py-4 text-xl font-bold">
          <BookOpen className="h-6 w-6" />
          <span>Library</span>
        </Link>

        <button
          type="button"
          className="mr-4 rounded-lg p-2 md:hidden"
          onClick={() => setOpen((value) => !value)}
          aria-label="Toggle navigation"
        >
          {open ? <X /> : <Menu />}
        </button>

        <div className={`${open ? "flex" : "hidden"} absolute left-0 top-full w-full flex-col gap-3 border-t border-white/10 bg-blue-950 px-4 py-4 md:static md:flex md:w-auto md:flex-row md:items-center md:border-0 md:bg-transparent md:px-4 md:py-0`}>
          <NavLink to="/" className={linkClass} onClick={() => setOpen(false)}>Home</NavLink>
          <NavLink to="/books" className={linkClass} onClick={() => setOpen(false)}>Books</NavLink>
          {user && (
            <>
              <NavLink to="/dashboard" className={linkClass} onClick={() => setOpen(false)}>Dashboard</NavLink>
              <NavLink to="/transactions" className={linkClass} onClick={() => setOpen(false)}>Transactions</NavLink>
              {user.role !== "admin" && <NavLink to="/borrowed" className={linkClass} onClick={() => setOpen(false)}>Borrowed</NavLink>}
              <NavLink to="/profile" className={linkClass} onClick={() => setOpen(false)}>Profile</NavLink>
            </>
          )}
          {user ? (
            <button type="button" onClick={handleLogout} className="rounded-lg border border-white/20 px-4 py-2 text-sm font-semibold hover:bg-white/10">
              Logout
            </button>
          ) : (
            <>
              <Link to="/login" className="text-sm font-semibold text-slate-300 hover:text-white">Login</Link>
              <Link to="/register" className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-semibold hover:bg-blue-500">Register</Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
