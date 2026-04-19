const MessageInput = ({ input, setInput, onSend }) => {
  const handleKeyDown = (e) => {
    if (e.key === "Enter") {
      e.preventDefault();
      onSend();
    }
  };

  return (
    <div style={{ display: "flex", padding: "10px" }}>
      <input
        value={input}
        onChange={(e) => setInput(e.target.value)}
        onKeyDown={handleKeyDown}
        style={{ flex: 1 }}
      />

      <button onClick={onSend}>Send</button>
    </div>
  );
};

export default MessageInput;