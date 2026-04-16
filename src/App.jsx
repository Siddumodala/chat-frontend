import React, { useState, useEffect } from "react";
import io from "socket.io-client";

function App() {
  const [socket, setSocket] = useState(null);
  const [username, setUsername] = useState("");
  const [message, setMessage] = useState("");
  const [chat, setChat] = useState([]);

  // ✅ create socket ONCE
  useEffect(() => {
    const newSocket = io("https://chat-app-pnm3.onrender.com");
    setSocket(newSocket);

    return () => {
      newSocket.disconnect();
    };
  }, []);

  // ✅ listen for messages
  useEffect(() => {
    if (!socket) return;

    socket.on("receive_message", (data) => {
      setChat((prev) => [...prev, data]);
    });

    return () => {
      socket.off("receive_message");
    };
  }, [socket]);

  const sendMessage = () => {
    if (message !== "" && socket) {
      const msgData = {
        user: username,
        message: message,
      };

      socket.emit("send_message", msgData);
      setMessage("");
    }
  };

  return (
    <div style={{ textAlign: "center", padding: "2rem" }}>
      <h2>💬 Chat App</h2>

      <input
        placeholder="Enter name"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <div style={{ border: "1px solid black", height: "200px", overflowY: "scroll", margin: "1rem" }}>
        {chat.map((msg, index) => (
          <p key={index}>
            <strong>{msg.user}: </strong>{msg.message}
          </p>
        ))}
      </div>

      <input
        placeholder="Type message"
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />

      <button onClick={sendMessage}>Send</button>
    </div>
  );
}

export default App;