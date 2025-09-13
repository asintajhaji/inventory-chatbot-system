import React, { useState } from "react";

const Chatbot = ({ inventory, setInventory }) => {
  const [messages, setMessages] = useState([
    { sender: "bot", text: "👋 Hi! I can help you manage your inventory. Try 'add 5 shoes' or 'view'." },
  ]);
  const [input, setInput] = useState("");

  const handleSend = () => {
    if (!input.trim()) return;
    const newMessage = { sender: "user", text: input };
    setMessages([...messages, newMessage]);

    // Chatbot logic (add, view, etc.)
    const words = input.toLowerCase().split(" ");
    if (words[0] === "add" && !isNaN(words[1])) {
      const qty = parseInt(words[1]);
      const item = words.slice(2).join(" ");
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
    } else if (words[0] === "view") {
      setMessages((prev) => [
        ...prev,
        { sender: "bot", text: JSON.stringify(inventory, null, 2) },
      ]);
    }

    setInput("");
  };

  return (
    <div className="flex flex-col h-full border rounded bg-white">
      {/* Chatbot Heading */}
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
