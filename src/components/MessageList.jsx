const MessageList = ({ messages, currentUser, chatEndRef, theme }) => {
  return (
    <div style={{ flex: 1, overflowY: "auto", padding: "10px" }}>
      {messages.map((msg, i) => {
        const isMe = msg.sender === currentUser;

        return (
          <div
            key={i}
            style={{
              display: "flex",
              justifyContent: isMe ? "flex-end" : "flex-start",
            }}
          >
            <div
              style={{
                background: isMe ? theme.sent : theme.received,
                padding: "10px",
                borderRadius: "10px",
                margin: "5px",
              }}
            >
              {msg.content}
            </div>
          </div>
        );
      })}
      <div ref={chatEndRef}></div>
    </div>
  );
};

export default MessageList;