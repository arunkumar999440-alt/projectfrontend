import { useState } from "react";
import api from "../services/api";
import { useAuth } from "../context/AuthContext";

export default function Profile() {
  const { user, login } = useAuth();
  const [name, setName] = useState(user?.name || "");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const submit = async (event) => {
    event.preventDefault();
    try {
      const response = await api.put("/users/profile", { name });
      login(response.data.user);
      setMessage("Profile updated successfully");
    } catch (err) {
      setError(err.response?.data?.message || "Unable to update profile");
    }
  };
  return <main className="mx-auto max-w-xl px-6 py-10"><h1 className="text-3xl font-bold">Profile</h1><form onSubmit={submit} className="mt-6 rounded-xl border bg-white p-6"><label className="text-sm font-semibold">Name<input value={name} onChange={(event) => setName(event.target.value)} required className="mt-1 w-full rounded-lg border p-3"/></label><p className="mt-4 text-sm text-slate-500">Email: {user?.email}</p><p className="mt-1 text-sm text-slate-500">Role: {user?.role}</p>{message && <p className="mt-4 text-emerald-700">{message}</p>}{error && <p className="mt-4 text-red-700">{error}</p>}<button className="mt-5 rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white">Save profile</button></form></main>;
}
