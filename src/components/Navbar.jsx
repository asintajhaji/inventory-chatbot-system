// src/components/Navbar.jsx
import React, { useState, useEffect } from "react";

const Navbar = ({ onLogout, userName = "Asintaj" }) => {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    if (darkMode) document.documentElement.classList.add("dark");
    else document.documentElement.classList.remove("dark");
  }, [darkMode]);

  return (
    <header className="flex items-center justify-between px-6 py-3 bg-blue-600 dark:bg-gray-900 text-white shadow-md">
      <div className="flex items-center space-x-3">
        <img src="/logo.png" alt="Logo" className="h-9 w-9 object-contain" />
        <div>
          <div className="text-lg font-semibold">
            {userName} | Inventory Chatbot System
          </div>
          <div className="text-sm text-blue-100/80">Frontend • React • Tailwind</div>
        </div>
      </div>

      <div className="flex items-center space-x-4">
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="bg-white text-black px-3 py-1 rounded hover:bg-gray-200 dark:bg-gray-700 dark:text-white dark:hover:bg-gray-600 transition"
        >
          {darkMode ? "☀️ Light" : "🌙 Dark"}
        </button>

    <button
         onClick={onLogout}   // ✅ passed from Home.jsx
         className="bg-red-500 text-white px-3 py-1 rounded">    
          Logout
    </button>

      </div>
    </header>
  );
};

export default Navbar;
