import React, { useState, useEffect } from "react";

function ChatBox() {
  const [messages, setMessages] = useState([]);
  const [newMsg, setNewMsg] = useState("");
  const [sender, setSender] = useState("Tenant");

  useEffect(() => {
    const savedMessages = JSON.parse(localStorage.getItem("chatMessages")) || [
      { sender: "Tenant", text: "Hello, my pipe is leaking!" },
      { sender: "Landlord", text: "Thanks, I’ll send someone soon." },
    ];
    setMessages(savedMessages);
  }, []);

  useEffect(() => {
    localStorage.setItem("chatMessages", JSON.stringify(messages));
  }, [messages]);

  const sendMessage = () => {
    if (!newMsg.trim()) return;
    const newMessage = { sender, text: newMsg };
    setMessages([...messages, newMessage]);
    setNewMsg("");
  };

  return (
    <div className="page">
      <h2>Tenant-Landlord Chat</h2>

      {}
      <div className="chat-box" style={{ border: "1px solid #ccc", padding: "10px", height: "200px", overflowY: "auto" }}>
        {messages.map((m, i) => (
          <p key={i}>
            <strong>{m.sender}:</strong> {m.text}
          </p>
        ))}
      </div>

      {}
      <select value={sender} onChange={(e) => setSender(e.target.value)}>
        <option value="Tenant">Tenant</option>
        <option value="Landlord">Landlord</option>
      </select>

      {}
      <input
        value={newMsg}
        onChange={(e) => setNewMsg(e.target.value)}
        placeholder="Type message..."
      />
      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default ChatBox;
