import React, { useState } from "react";

const Chatbot = ({ inventory, setInventory }) => {
  const [messages, setMessages] = useState([
    {
      sender: "bot",
      text: "👋 Hi! I can help you manage your inventory. Try 'add 5 items', 'remove 2 items', or 'view'.",
    },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;

    const userMessage = { sender: "user", text: input };
    setMessages((prev) => [...prev, userMessage]);

    const words = input.toLowerCase().split(" ");
    const command = words[0];
    const qty = parseInt(words[1]);
    const item = words.slice(2).join(" ");

    if (command === "add" && !isNaN(qty)) {
      // ✅ Add items
      setInventory((prev) => {
        const exists = prev.find((p) => p.name.toLowerCase() === item);
        if (exists) {
          return prev.map((p) =>
            p.name.toLowerCase() === item
              ? { ...p, quantity: p.quantity + qty }
              : p
          );
        } else {
          return [...prev, { name: item, quantity: qty }];
        }
      });
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: `✨ Added ${qty} ${item}(s)` },
      ]);
    } else if (command === "remove" && !isNaN(qty)) {
      // ✅ Remove items
      setInventory((prev) => {
        const exists = prev.find((p) => p.name.toLowerCase() === item);
        if (exists) {
          if (exists.quantity > qty) {
            return prev.map((p) =>
              p.name.toLowerCase() === item
                ? { ...p, quantity: p.quantity - qty }
                : p
            );
          } else {
            // remove item completely if qty is less or equal
            return prev.filter((p) => p.name.toLowerCase() !== item);
          }
        } else {
          return prev; // nothing to remove
        }
      });
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: `❌ Removed ${qty} ${item}(s)` },
      ]);
    } else if (command === "view") {
      // ✅ View items
      if (inventory.length === 0) {
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: "📦 Inventory is empty." },
        ]);
      } else {
        const list = inventory
          .map((p) => `${p.name}: ${p.quantity}`)
          .join(", ");
        setMessages((prev) => [
          ...prev,
          { sender: "bot", text: `📋 Inventory: ${list}` },
        ]);
      }
    } else {
      // ❓ Unknown command
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: "⚠️ Unknown command. Try 'add 5 shoes', 'remove 2 shoes', or 'view'." },
      ]);
    }

    setInput("");
  };

  return (
    <div className="flex flex-col h-full border rounded bg-white">
      {/* Heading */}
      <div className="p-2 border-b bg-gray-100 font-bold text-lg flex items-center">
        <span role="img" aria-label="chat">💬</span>
        <span className="ml-2">Inventory Chatbot</span>
      </div>

      {/* Messages */}
      <div className="flex-1 p-2 overflow-y-auto">
        {messages.map((msg, i) => (
          <div
            key={i}
            className={`p-2 my-1 rounded ${
              msg.sender === "bot"
                ? "bg-gray-200 text-black self-start"
                : "bg-blue-500 text-white self-end text-right"
            }`}
          >
            {msg.text}
          </div>
        ))}
      </div>

      {/* Input */}
      <div className="p-2 border-t flex">
        <input
          type="text"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="Type command..."
          className="flex-1 border p-2 rounded mr-2"
        />
        <button
          onClick={handleSend}
          className="bg-green-500 text-white px-3 py-1 rounded"
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default Chatbot;
