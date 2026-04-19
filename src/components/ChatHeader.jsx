const ChatHeader = ({ user }) => {
  return (
    <div style={{ padding: "10px", borderBottom: "1px solid #ccc" }}>
      <h3>{user}</h3>
    </div>
  );
};

export default ChatHeader;