import React, { useState } from "react";
import Navbar from "../components/Navbar";
import Chatbot from "../components/Chatbot";
import Dashboard from "../components/Dashboard";

const Home = ({ onLogout }) => {
  // ✅ Inventory as an array of objects
  const [inventory, setInventory] = useState([
    { id: 1, name: "Shoes", quantity: 10 },
    { id: 2, name: "Shirts", quantity: 5 },
    { id: 3, name: "Hats", quantity: 3 },
  ]);

  return (
    <div className="h-screen flex flex-col">
      {/* Pass onLogout to Navbar */}
      <Navbar onLogout={onLogout} /> 
      
      <div className="flex flex-1 flex-col md:flex-row">
        <div className="md:w-1/3 w-full border-r p-2 bg-gray-50">
          <Chatbot inventory={inventory} setInventory={setInventory} />
        </div>
        <div className="md:w-2/3 w-full p-2 bg-white">
          <Dashboard inventory={inventory} setInventory={setInventory} />
        </div>
      </div>
    </div>
  );
};

export default Home;
