
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";
import { Eye, EyeOff } from "lucide-react";

function Login() {

  const navigate = useNavigate();
  const { login } = useAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const [userData, setUserdata] = useState({
    email: "",
    password: ""
  });

  const [loading, setLoading] = useState(false);

  function handleChange(e) {
    setUserdata({
      ...userData,
      [e.target.name]: e.target.value
    });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/login",
        userData
      );

      login(response.data.user);

      navigate("/dashboard");

    } catch (error) {

      setError(error.response?.data?.message || "Login failed");

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-950">
          Login
        </h1>

        <p className="text-center text-gray-500 mt-2">
          Welcome back to our library
        </p>

        <form onSubmit={handleSubmit} className="mt-8">

          <label>Email</label>

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={userData.email}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg mt-2 mb-5"
          />

          <label>Password</label>
          <div className="relative">
          <input
            type={showPassword ? "text" : "password"}
            name="password"
            placeholder="Enter your password"
            value={userData.password}
            onChange={handleChange}
            required
            className="w-full border p-3 pr-12 rounded-lg mt-2 mb-5"
          />
          <button type="button" aria-label="Toggle password visibility" onClick={() => setShowPassword((value) => !value)} className="absolute right-3 top-5 text-gray-500">
            {showPassword ? <EyeOff size={18}/> : <Eye size={18}/>}
          </button>
          </div>
          {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white p-3 rounded-lg hover:bg-blue-800 disabled:opacity-50"
          >
            {loading ? "Logging in..." : "Login"}
          </button>

        </form>

        <p className="text-center mt-5 text-gray-600">
          Don't have an account?

          <Link
            to="/register"
            className="text-blue-700 font-bold ml-1"
          >
            Register
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Login;
