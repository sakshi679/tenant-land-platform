import React, { useEffect, useMemo, useRef, useState } from "react";
import { readJSON, writeJSON, uid } from "../utils/storage";

const LS_KEY = "tl_chat_messages";
const ROLES = ["Tenant", "Landlord"];

export default function Chat() {
  const [role, setRole] = useState(ROLES[0]);
  const [text, setText] = useState("");
  const [messages, setMessages] = useState(() => readJSON(LS_KEY, []));
  const endRef = useRef(null);

  useEffect(() => {
    writeJSON(LS_KEY, messages);
  }, [messages]);

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = () => {
    const trimmed = text.trim();
    if (!trimmed) return;
    const msg = {
      id: uid("msg"),
      sender: role,
      text: trimmed,
      status: "sent",
      ts: Date.now(),
    };
    const next = [...messages, msg];
    setMessages(next);
    setText("");

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: "delivered" } : m))
      );
    }, 400);

    setTimeout(() => {
      setMessages((prev) =>
        prev.map((m) => (m.id === msg.id ? { ...m, status: "read" } : m))
      );
    }, 900);
  };

  const clearChat = () => {
    setMessages([]);
    writeJSON(LS_KEY, []);
  };

  const toggleRole = () => {
    setRole((r) => (r === ROLES[0] ? ROLES[1] : ROLES[0]));
  };

  const grouped = useMemo(() => {
    return messages.reduce((acc, m) => {
      const d = new Date(m.ts);
      const k = d.toLocaleDateString();
      acc[k] = acc[k] || [];
      acc[k].push(m);
      return acc;
    }, {});
  }, [messages]);

  return (
    <div>
      <h2>Chat</h2>

      <div style={{ display: "flex", gap: 12, marginBottom: 12 }}>
        <button onClick={toggleRole} title="Switch sender">
          Sender: {role}
        </button>
        <button onClick={clearChat}>Clear Conversation</button>
      </div>

      <div className="chat-box" style={{ display: "flex", flexDirection: "column", gap: 8 }}>
        {Object.entries(grouped).map(([day, msgs]) => (
          <div key={day}>
            <div
              style={{
                textAlign: "center",
                fontSize: 12,
                opacity: 0.7,
                margin: "6px 0 10px",
              }}
            >
              {day}
            </div>
            {msgs.map((m) => {
              const mine = m.sender === role;
              return (
                <div
                  key={m.id}
                  style={{
                    display: "flex",
                    justifyContent: mine ? "flex-end" : "flex-start",
                    marginBottom: 6,
                  }}
                >
                  <div
                    style={{
                      maxWidth: "80%",
                      padding: "8px 12px",
                      borderRadius: 10,
                      background: mine ? "#e8d9d4" : "#ffffff",
                      border: "1px solid #bcaaa4",
                    }}
                  >
                    <div style={{ fontSize: 12, opacity: 0.7, marginBottom: 4 }}>
                      {m.sender}
                    </div>
                    <div style={{ whiteSpace: "pre-wrap" }}>{m.text}</div>
                    <div
                      style={{
                        fontSize: 11,
                        opacity: 0.6,
                        marginTop: 6,
                        display: "flex",
                        gap: 8,
                        justifyContent: "space-between",
                      }}
                    >
                      <span>{new Date(m.ts).toLocaleTimeString()}</span>
                      <span style={{ textTransform: "capitalize" }}>{m.status}</span>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        ))}
        <div ref={endRef} />
      </div>

      <div style={{ display: "flex", gap: 8 }}>
        <input
          placeholder="Type a message"
          value={text}
          onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && sendMessage()}
        />
        <button onClick={sendMessage}>Send</button>
      </div>
    </div>
  );
}
