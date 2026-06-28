import React, { createContext, useContext, useState, useEffect } from "react";
import { ref, push, onValue } from "firebase/database";
import { rtdb } from "../firebase/config";
import { useAuth } from "./AuthContext";

const ChatContext = createContext();

export const ChatProvider = ({ children }) => {
  const { user } = useAuth();
  const [activeChat, setActiveChat] = useState("global");
  const [messagesByRoom, setMessagesByRoom] = useState({});

  const subscribeRoom = (roomId) => {
    const roomRef = ref(rtdb, `chats/${roomId}`);
    return onValue(roomRef, (snap) => {
      const data = snap.val();
      const msgs = data
        ? Object.entries(data)
            .map(([id, v]) => ({ id, ...v }))
            .sort((a, b) => a.timestamp - b.timestamp)
            .slice(-80)
        : [];
      setMessagesByRoom((prev) => ({ ...prev, [roomId]: msgs }));
    });
  };

  useEffect(() => {
    const unsub = subscribeRoom("global");
    return () => unsub();
  }, []);

  const sendMessage = (text, roomId = "global") => {
    if (!text.trim() || !user) return;
    push(ref(rtdb, `chats/${roomId}`), {
      text: text.trim(),
      uid: user.uid,
      username: user.displayName || "Player",
      timestamp: Date.now(),
    });
  };

  return (
    <ChatContext.Provider value={{ activeChat, setActiveChat, messagesByRoom, sendMessage, subscribeRoom }}>
      {children}
    </ChatContext.Provider>
  );
};

export const useChat = () => useContext(ChatContext);
