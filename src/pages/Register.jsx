
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

function Register() {

  const navigate = useNavigate();
  const { login } = useAuth();
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  const [userData, setUserdata] = useState({
    name: "",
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
    if (userData.password !== confirmPassword) {
      setError("Passwords do not match");
      return;
    }

    try {
      setLoading(true);

      const response = await api.post(
        "/auth/register",
        userData
      );

      login(response.data.user);

      navigate("/dashboard");

    } catch (error) {

      setError(error.response?.data?.message || "Registration failed");

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 px-4">

      <div className="bg-white shadow-xl rounded-xl p-8 w-full max-w-md">

        <h1 className="text-3xl font-bold text-center text-blue-950">
          Create Account
        </h1>

        <form onSubmit={handleSubmit} className="mt-8">

          <input
            type="text"
            name="name"
            placeholder="Enter your name"
            value={userData.name}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg mb-5"
          />

          <input
            type="email"
            name="email"
            placeholder="Enter your email"
            value={userData.email}
            onChange={handleChange}
            required
            className="w-full border p-3 rounded-lg mb-5"
          />

          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={userData.password}
            onChange={handleChange}
            required
            minLength={8}
            className="w-full border p-3 rounded-lg mb-5"
          />
          <input
            type="password"
            name="confirmPassword"
            placeholder="Confirm your password"
            value={confirmPassword}
            onChange={(event) => setConfirmPassword(event.target.value)}
            required
            minLength={8}
            className="w-full border p-3 rounded-lg mb-5"
          />
          {error && <p className="mb-4 rounded-lg bg-red-50 p-3 text-sm text-red-700" role="alert">{error}</p>}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-blue-700 text-white p-3 rounded-lg disabled:opacity-50"
          >
            {loading ? "Creating account..." : "Register"}
          </button>

        </form>

        <p className="text-center mt-5">
          Already have an account?

          <Link
            to="/login"
            className="text-blue-700 ml-1 font-bold"
          >
            Login
          </Link>
        </p>

      </div>
    </div>
  );
}

export default Register;
