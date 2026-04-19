const Sidebar = ({ chats, selectedUser, setSelectedUser, unreadMap, messagesMap }) => {

  const getLastMessage = (user) => {
    const msgs = messagesMap[user] || [];
    return msgs.length ? msgs[msgs.length - 1].content : "";
  };

  return (
    <div style={{ width: "280px", borderRight: "1px solid #ccc" }}>
      {chats.map((user) => (
        <div
          key={user}
          onClick={() => setSelectedUser(user)}
          style={{
            padding: "10px",
            background: selectedUser === user ? "#eee" : "white",
            display: "flex",
            justifyContent: "space-between",
          }}
        >
          <div>
            <div>{user}</div>
            <div style={{ fontSize: "12px" }}>{getLastMessage(user)}</div>
          </div>

          {unreadMap[user] > 0 && <span>🔴</span>}
        </div>
      ))}
    </div>
  );
};

export default Sidebar;