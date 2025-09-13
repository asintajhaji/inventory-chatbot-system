import React, { useState } from "react";
import {
  BarChart,
  Bar,
  PieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042", "#AA66CC"];

const Dashboard = ({ inventory, setInventory, onLogout }) => {
  const [newItem, setNewItem] = useState("");
  const [newQty, setNewQty] = useState("");

  // ✅ Add new item
  const addItem = () => {
    if (!newItem || !newQty) return;
    const id = Date.now();
    setInventory([
      ...inventory,
      { id, name: newItem, quantity: parseInt(newQty) },
    ]);
    setNewItem("");
    setNewQty("");
  };

  // ✅ Update quantity
  const updateItem = (id, qty) => {
    setInventory(
      inventory.map((item) =>
        item.id === id ? { ...item, quantity: parseInt(qty) } : item
      )
    );
  };

  // ✅ Delete item
  const deleteItem = (id) => {
    setInventory(inventory.filter((item) => item.id !== id));
  };

  return (
    <div className="p-4">
      {/* Header with Logout */}
      <div className="p-2 border-b bg-gray-100 font-bold text-lg flex justify-between items-center mb-4">
        <div className="flex items-center">
          <span role="img" aria-label="chart">📊</span>
          <span className="ml-2">Inventory Dashboard</span>
        </div>
        
      </div>

      {/* Add new item form */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Item name"
          className="border px-2 py-1 rounded"
          value={newItem}
          onChange={(e) => setNewItem(e.target.value)}
        />
        <input
          type="number"
          placeholder="Quantity"
          className="border px-2 py-1 rounded"
          value={newQty}
          onChange={(e) => setNewQty(e.target.value)}
        />
        <button
          onClick={addItem}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Add
        </button>
      </div>

      {/* Inventory table */}
      <table className="w-full border mb-6">
        <thead>
          <tr className="bg-gray-200">
            <th className="border px-2 py-1">Item</th>
            <th className="border px-2 py-1">Quantity</th>
            <th className="border px-2 py-1">Status</th>
            <th className="border px-2 py-1">Actions</th>
          </tr>
        </thead>
        <tbody>
          {inventory.map((item) => (
            <tr key={item.id}>
              {/* Item Name */}
              <td className="border px-2 py-1">{item.name}</td>

              {/* Editable Quantity */}
              <td className="border px-2 py-1">
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => updateItem(item.id, e.target.value)}
                  className="border px-1 w-20"
                />
              </td>

              {/* Status */}
              <td
                className={`border px-2 py-1 font-semibold ${
                  item.quantity < 5 ? "text-red-600" : "text-green-600"
                }`}
              >
                {item.quantity < 5 ? "⚠️ Low Stock" : "✅ In Stock"}
              </td>

              {/* Delete */}
              <td className="border px-2 py-1">
                <button
                  onClick={() => deleteItem(item.id)}
                  className="bg-red-500 text-white px-2 py-1 rounded"
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* Charts */}
      <div className="grid md:grid-cols-2 gap-4">
        {/* Bar Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={inventory}>
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Legend />
            <Bar dataKey="quantity" fill="#0088FE" />
          </BarChart>
        </ResponsiveContainer>

        {/* Pie Chart */}
        <ResponsiveContainer width="100%" height={300}>
          <PieChart>
            <Pie
              data={inventory}
              dataKey="quantity"
              nameKey="name"
              cx="50%"
              cy="50%"
              outerRadius={100}
              label
            >
              {inventory.map((_, index) => (
                <Cell
                  key={`cell-${index}`}
                  fill={COLORS[index % COLORS.length]}
                />
              ))}
            </Pie>
            <Tooltip />
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
};

export default Dashboard;
