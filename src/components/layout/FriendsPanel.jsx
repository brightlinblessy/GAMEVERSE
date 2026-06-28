import React, { useState, useRef, useEffect } from "react";
import { friendsData, groupChats } from "../../firebase/seedData";
import { useChat } from "../../context/ChatContext";
import { useAuth } from "../../context/AuthContext";

export default function FriendsPanel() {
  const [chatInput, setChatInput] = useState("");
  const { sendMessage, messagesByRoom } = useChat();
  const { user } = useAuth();
  const [showMessages, setShowMessages] = useState(false);

  const handleSend = () => {
    if (chatInput.trim()) {
      sendMessage(chatInput, "global");
      setChatInput("");
    }
  };

  const messages = messagesByRoom["global"] || [];

  return (
    <aside className="friends-panel">
      <div className="panel-header">
        <span className="panel-title">Friends</span>
        <div style={{ display: "flex", gap: 4 }}>
          <button className="panel-icon-btn" title="Add friend">👤+</button>
          <button className="panel-icon-btn" title="Search friends">🔍</button>
        </div>
      </div>

      <div className="friends-list thin-scroll" style={{ flex: showMessages ? 0 : 1 }}>
        {/* Online */}
        <div className="friends-section-label">Online — {friendsData.online.length}</div>
        {friendsData.online.map((f) => (
          <div className="friend-row" key={f.id}>
            <div className="friend-avatar">
              {f.name.slice(0, 2)}
              <span className={`friend-status-dot ${f.status.includes("Playing") || f.status.includes("Arena") || f.status.includes("Lobby") ? "ingame" : "online"}`} />
            </div>
            <div className="friend-info">
              <div className="friend-name">{f.name}</div>
              <div className="friend-activity">{f.status}</div>
            </div>
            <button className="friend-chat-btn" title="Message">💬</button>
          </div>
        ))}

        {/* Offline */}
        <div className="friends-section-label" style={{ marginTop: 8 }}>Offline — {friendsData.offline.length}</div>
        {friendsData.offline.map((f) => (
          <div className="friend-row" key={f.id}>
            <div className="friend-avatar" style={{ opacity: 0.5 }}>
              {f.name.slice(0, 2)}
              <span className="friend-status-dot offline" />
            </div>
            <div className="friend-info">
              <div className="friend-name" style={{ color: "var(--text-muted)" }}>{f.name}</div>
              <div className="friend-activity">Offline</div>
            </div>
          </div>
        ))}

        <button className="view-all-btn">View All Friends ▾</button>

        {/* Group Chats */}
        <div className="group-chat-section">
          <div className="panel-header" style={{ padding: "10px 16px" }}>
            <span style={{ fontSize: "0.78rem", fontWeight: 700, color: "var(--text-secondary)", textTransform: "uppercase", letterSpacing: 1 }}>Group Chats</span>
            <button className="panel-icon-btn">+</button>
          </div>
          {groupChats.map((g) => (
            <div className="group-row" key={g.id}>
              <div className="group-icon">💬</div>
              <div className="group-info">
                <div className="group-name">{g.name}</div>
                <div className="group-members">{g.members} Members</div>
              </div>
            </div>
          ))}
        </div>

        {/* Live chat messages preview */}
        {messages.length > 0 && (
          <div style={{ padding: "10px 12px", borderTop: "1px solid var(--border)" }}>
            <div style={{ fontSize: "0.68rem", fontWeight: 700, letterSpacing: 1, textTransform: "uppercase", color: "var(--text-muted)", marginBottom: 8 }}>
              Live Chat
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 6, maxHeight: 120, overflowY: "auto" }}>
              {messages.slice(-5).map((msg) => (
                <div key={msg.id} style={{ fontSize: "0.75rem" }}>
                  <span style={{ color: "var(--accent)", fontWeight: 600 }}>{msg.username}: </span>
                  <span style={{ color: "var(--text-secondary)" }}>{msg.text}</span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* Quick Chat Input */}
      <div className="quick-chat">
        <input
          value={chatInput}
          onChange={(e) => setChatInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && handleSend()}
          placeholder="Type a message..."
        />
        <button className="quick-chat-btn" onClick={handleSend} title="Send emoji">😊</button>
        <button className="quick-chat-btn" onClick={handleSend} title="Send">➤</button>
      </div>
    </aside>
  );
}
