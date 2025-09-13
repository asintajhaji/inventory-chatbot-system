// src/pages/Login.jsx
import React, { useEffect, useState } from "react";

export default function Login({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [remember, setRemember] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const saved = localStorage.getItem("rememberedEmail");
    if (saved) {
      setEmail(saved);
      setRemember(true);
    }
  }, []);

  const validate = () => {
    if (!email) return "Email is required.";
    if (!/\S+@\S+\.\S+/.test(email)) return "Enter a valid email.";
    if (!password) return "Password is required.";
    if (password.length < 6) return "Password must be at least 6 characters.";
    return "";
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const v = validate();
    if (v) {
      setError(v);
      return;
    }
    // demo credentials - replace with backend call
    if (email === "admin@example.com" && password === "admin123") {
      setError("");
      if (remember) localStorage.setItem("rememberedEmail", email);
      else localStorage.removeItem("rememberedEmail");
      onLogin(email);
    } else {
      setError("Invalid credentials (demo). Try admin@example.com / admin123");
    }
  };

  return (
    <div className="flex h-screen items-center justify-center bg-gray-100 dark:bg-gray-900">
      <div className="w-full max-w-md bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6">
        <div className="flex justify-center mb-4">
          <img src="/logo.png" alt="Logo" className="h-16 w-16 object-contain" />
        </div>
        <h2 className="text-2xl font-bold text-center mb-4 text-gray-800 dark:text-white">
          Inventory Chatbot System
        </h2>

        {error && <p className="text-red-500 text-sm mb-3">{error}</p>}

        <form onSubmit={handleSubmit} className="space-y-4">
          <label className="block">
            <span className="text-sm text-gray-700 dark:text-gray-200">Email</span>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-1 block w-full rounded-md border px-3 py-2 dark:bg-gray-700 dark:text-white"
              placeholder="you@example.com"
            />
          </label>

          <label className="block">
            <span className="text-sm text-gray-700 dark:text-gray-200">Password</span>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="mt-1 block w-full rounded-md border px-3 py-2 dark:bg-gray-700 dark:text-white"
              placeholder="Password (min 6 chars)"
            />
          </label>

          <div className="flex items-center justify-between">
            <label className="flex items-center text-sm text-gray-700 dark:text-gray-200">
              <input type="checkbox" checked={remember} onChange={() => setRemember(!remember)} className="mr-2" />
              Remember me
            </label>
            <a className="text-sm text-blue-600 hover:underline" href="#">Forgot password?</a>
          </div>

          <button className="w-full bg-blue-600 text-white py-2 rounded-md hover:bg-blue-700">Login</button>
        </form>
      </div>
    </div>
  );
}
