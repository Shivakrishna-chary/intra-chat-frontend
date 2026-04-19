import { useState, useEffect, useRef } from "react";
import { connectWebSocket, sendMessage } from "./websocket";
import { API_BASE_URL } from "./config";

const Chat = ({ currentUser }) => {
  const [selectedUser, setSelectedUser] = useState(null);
  const [messagesMap, setMessagesMap] = useState({});
  const [input, setInput] = useState("");
  const [newUser, setNewUser] = useState("");
  const [chats, setChats] = useState([]);
  const [unreadMap, setUnreadMap] = useState({});
const [menuOpen, setMenuOpen] = useState(false);
  const chatEndRef = useRef(null);

  // 🔥 Get last message time
  const getLastMessageTime = (user) => {
    const msgs = messagesMap[user] || [];
    if (!msgs.length) return 0;
    return new Date(msgs[msgs.length - 1].createdAt).getTime();
  };

  //theme
  const theme = {
  bg: "#efeae2",
  sidebar: "#ffffff",
  header: "#f0f2f5",
  border: "#ddd",

  sent: "#0084ff",
  received: "#ffffff",

  textPrimary: "#111",
  textSecondary: "#666",

  inputBg: "#ffffff",
  button: "#0084ff",
};

  // 🔥 Load chats
  const loadChats = async () => {
    const res = await fetch(
      `${API_BASE_URL}/api/chat/conversations?username=${currentUser}`
    );
    const data = await res.json();
    setChats(data);
  };

  useEffect(() => {
    loadChats();
  }, [currentUser]);

  // 🔥 WebSocket (ONLY ONCE)
  useEffect(() => {
    connectWebSocket(currentUser, (msg) => {
      const otherUser =
        msg.sender === currentUser ? msg.receiver : msg.sender;

      // store messages
      setMessagesMap((prev) => {
        const existing = prev[otherUser] || [];

        const exists = existing.some(
          (m) =>
            m.sender === msg.sender &&
            m.content === msg.content &&
            m.createdAt === msg.createdAt
        );

        if (exists) return prev;

        return {
          ...prev,
          [otherUser]: [...existing, msg],
        };
      });

      // update chats and sort
      setChats((prev) => {
        const updated = prev.includes(otherUser)
          ? prev
          : [...prev, otherUser];

        return [...updated].sort(
          (a, b) => getLastMessageTime(b) - getLastMessageTime(a)
        );
      });

      // unread logic
      if (msg.receiver === currentUser) {
        setUnreadMap((prev) => {
          if (selectedUser === otherUser) return prev;

          return {
            ...prev,
            [otherUser]: (prev[otherUser] || 0) + 1,
          };
        });
      }
    });
  }, [currentUser]);

  // 🔥 Load messages
  const loadMessages = async (user) => {
    const res = await fetch(
      `${API_BASE_URL}/api/chat/history?user1=${currentUser}&user2=${user}`
    );
    const data = await res.json();

    setMessagesMap((prev) => ({
      ...prev,
      [user]: data,
    }));
  };

  const menuItemStyle = {
  padding: "10px",
  cursor: "pointer",
  borderBottom: "1px solid #eee",
};

  useEffect(() => {
    if (selectedUser) loadMessages(selectedUser);
  }, [selectedUser]);

  // 🔥 Auto scroll
  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messagesMap, selectedUser]);

  // 🔥 Send message
  const handleSend = () => {
    if (!input.trim() || !selectedUser) return;

    sendMessage({
      sender: currentUser,
      receiver: selectedUser,
      content: input,
    });

    setInput("");
  };

  // 🔥 Enter send
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      handleSend();
    }
  };

  // 🔥 Last message preview
  const getLastMessage = (user) => {
    const msgs = messagesMap[user] || [];
    return msgs.length ? msgs[msgs.length - 1].content : "";
  };

  // 🔥 Sorted chats for UI
  const sortedChats = [...chats].sort(
    (a, b) => getLastMessageTime(b) - getLastMessageTime(a)
  );

// 🔥 CLEAR FOR ME
const clearForMe = () => {
  if (!selectedUser) return;

  setMessagesMap((prev) => ({
    ...prev,
    [selectedUser]: [],
  }));

  setMenuOpen(false);
};

// 🔥 CLEAR FOR EVERYONE (API REQUIRED)
const clearForEveryone = async () => {
  if (!selectedUser) return;

  await fetch(
    `${API_BASE_URL}/api/chat/clear?user1=${currentUser}&user2=${selectedUser}`,
    { method: "DELETE" }
  );

  setMessagesMap((prev) => ({
    ...prev,
    [selectedUser]: [],
  }));

  setMenuOpen(false);
};


const startChat = async () => {
  if (!newUser.trim()) return;

  const res = await fetch(
    `${API_BASE_URL}/api/user/exists?username=${newUser}`
  );

  const exists = await res.json();

  if (!exists) {
    alert("No users found"); // ✅ FIX
    return; // ❗ VERY IMPORTANT
  }

  if (!chats.includes(newUser)) {
    setChats((prev) => [...prev, newUser]);
  }

  setSelectedUser(newUser);
  setNewUser("");
};

// 🔥 DELETE CHAT
const deleteChat = () => {
  if (!selectedUser) return;

  setChats((prev) => prev.filter((u) => u !== selectedUser));

  setMessagesMap((prev) => {
    const updated = { ...prev };
    delete updated[selectedUser];
    return updated;
  });

  setSelectedUser(null);
  setMenuOpen(false);
};

  return (
    <div style={{ display: "flex", height: "100%", width: "100%", background: theme.bg, }}>
      
      {/* LEFT PANEL */}
      <div style={{ 
        width: "280px",
    background: theme.sidebar,
    borderRight: `1px solid ${theme.border}`,
    display: "flex",
    flexDirection: "column",
    padding: "10px",
     }}>
        <h3>{currentUser}</h3>

       <div style={{ marginTop: "15px" }}>
  <input
    value={newUser}
    onChange={(e) => setNewUser(e.target.value)}
    placeholder="Enter username"
    style={{
      width: "100%",
      padding: "12px 16px",
      fontSize: "15px",
      borderRadius: "25px",
      border: "1px solid #ccc",
      outline: "none",
      marginBottom: "10px",
      transition: "0.2s",
    }}
    onFocus={(e) => (e.target.style.border = "1px solid #0084ff")}
    onBlur={(e) => (e.target.style.border = "1px solid #ccc")}
  />

  <button
    onClick={startChat}
    style={{
      width: "100%",
      padding: "12px",
      fontSize: "15px",
      borderRadius: "25px",
      border: "none",
      background: "#0084ff",
      color: "white",
      cursor: "pointer",
      fontWeight: "500",
      transition: "0.2s",
    }}
    onMouseEnter={(e) => (e.target.style.background = "#0072e6")}
    onMouseLeave={(e) => (e.target.style.background = "#0084ff")}
  >
    Start Chat
  </button>
</div>
        

        <hr />

        {sortedChats.map((user) => (
          <div
            key={user}
            onClick={() => {
              setSelectedUser(user);
              setUnreadMap((prev) => ({ ...prev, [user]: 0 }));
            }}
            style={{
              padding: "10px",
              cursor: "pointer",
              background: selectedUser === user ? "#d0e7ff" : "white",
              display: "flex",
              justifyContent: "space-between",
            }}
          >
            <div>
              <div>{user}</div>
              <div style={{ fontSize: "12px", color: "#555" }}>
                {getLastMessage(user)}
              </div>
            </div>

            {unreadMap[user] > 0 && <span>🔴</span>}
          </div>
        ))}
      </div>

      {/* RIGHT PANEL */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column" }}>
        
        {selectedUser ? (
          <>
            {/* <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
              <h3>Chat with {selectedUser}</h3>
            </div> */}
            <div
  style={{
    padding: "10px",
    borderBottom: "1px solid #ccc",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    background: theme.header,
    borderBottom: `1px solid ${theme.border}`,
  }}
>
  <h3>Chat with {selectedUser}</h3>

  {/* 🔥 THREE DOTS */}
  <div style={{ position: "relative" }}>
    <button
      onClick={() => setMenuOpen(!menuOpen)}
      style={{
        border: "none",
        background: "transparent",
        fontSize: "20px",
        cursor: "pointer",
      }}
    >
      ⋮
    </button>

    {/* 🔥 DROPDOWN */}
    {menuOpen && (
      <div
        style={{
          position: "absolute",
          right: 0,
          top: "30px",
          background: "white",
          border: "1px solid #ccc",
          borderRadius: "5px",
          width: "180px",
          boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
          zIndex: 10,
        }}
      >
        <div
          style={menuItemStyle}
          onClick={clearForEveryone}
        >
          Clear for everyone
        </div>

        <div
          style={menuItemStyle}
          onClick={clearForMe}
        >
          Clear for me
        </div>

        <div
          style={{ ...menuItemStyle, color: "red" }}
          onClick={deleteChat}
        >
          Delete chat
        </div>
      </div>
    )}
  </div>
</div>

            <div style={{ flex: 1, overflowY: "auto",padding: "15px",
    background: theme.bg, }}>
              {(messagesMap[selectedUser] || []).map((msg, i) => {
                const isMe = msg.sender === currentUser;

                const time = msg.createdAt
                  ? new Date(msg.createdAt).toLocaleTimeString([], {
                      hour: "2-digit",
                      minute: "2-digit",
                    })
                  : "";

                return (
                  <div
                    key={i}
                    style={{
                      display: "flex",
                      justifyContent: isMe ? "flex-end" : "flex-start",
                      marginBottom: "8px",
                    }}
                  >
                    <div
                      style={{
                        background: isMe ? theme.sent : theme.received,
    color: isMe ? "white" : theme.textPrimary,
    padding: "8px 12px",
    borderRadius: "12px",
    maxWidth: "60%",
    boxShadow: "0 1px 1px rgba(0,0,0,0.1)",
                      }}
                    >
                      <div>{msg.content}</div>

                      <div
                        style={{
                          fontSize: "10px",
                          textAlign: "right",
                          marginTop: "5px",
                          opacity: 0.6,
                        }}
                      >
                        {time}
                      </div>
                    </div>
                  </div>
                );
              })}

              <div ref={chatEndRef}></div>
            </div>

            <div style={{  display: "flex",
    padding: "10px",
    background: theme.header,
    borderTop: `1px solid ${theme.border}`, }}>
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder="Type message..."
                style={{ flex: 1,
  padding: "10px 14px",
  borderRadius: "20px",
  border: "1px solid #ccc",
  outline: "none",
  background: theme.inputBg,}}
              />

              <button onClick={handleSend} style={{
    marginLeft: "10px",
    padding: "10px 16px",
    borderRadius: "20px",
    background: theme.button,
    color: "white",
    border: "none",
    cursor: "pointer",
  }}>Send</button>
            </div>
          </>
        ) : (
          <>
          <h3 style={{ textAlign: "center" }}>Start a chat</h3>
          <div style={{ textAlign: "center", marginTop: "20px" }}>
            Remember when The Great Alexandar Graham Bell invented the telephone just to listen to his wife's voice? Yeah, we are not doing that here. Select a chat or start a new one!
          </div>
           <div style={{ textAlign: "center", marginTop: "20px" }}>
            <img src="https://static.vecteezy.com/system/resources/thumbnails/071/127/914/small/lonely-man-walking-in-the-rain-at-night-photo.jpg" alt="broken heart developer" style={{ width: "1050px", height: "500px" }} />
          </div>
           <div style={{ textAlign: "center", marginTop: "20px", fontSize: "12px", color: "#555" }}>
            (This is made by a Lazy Developer just to chat with his most important person 😉)
          </div>
          </>
        )}
      </div>
    </div>
  );
};

export default Chat;