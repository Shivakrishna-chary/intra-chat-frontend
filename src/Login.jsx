import { useState } from "react";
import { API_BASE_URL } from "./config";

const Login = ({ onLogin, goToRegister }) => {  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);

  const [secret, setSecret] = useState("");

  // 🔐 LOGIN
  // const handleLogin = async () => {
  //   if (!username.trim()) return;

  //   setLoading(true);

  //   const res = await fetch(
  //     `http://localhost:8080/api/user/exists?username=${username}`
  //   );
  //   const exists = await res.json();

  //   if (!exists) {
  //     alert("User does not exist. Please register.");
  //     setLoading(false);
  //     return;
  //   }

  //   onLogin(username);
  //   setLoading(false);
  // };
  const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "15px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

  const handleLogin = async () => {
  if (!username.trim() || !secret.trim()) return;

  setLoading(true);

  const res = await fetch(
    `${API_BASE_URL}/api/auth/login?username=${username}&secret=${secret}`,
    { method: "POST" }
  );

  if (!res.ok) {
    alert("Invalid username or secret");
    setLoading(false);
    return;
  }

  onLogin(username);
  setLoading(false);
};

  // 🆕 REGISTER
  const handleRegister = async () => {
    if (!username.trim()) return;

    setLoading(true);

    const res = await fetch(
      `${API_BASE_URL}/api/user/register?username=${username}`,
      { method: "POST" }
    );

    if (!res.ok) {
      alert("Username already exists");
      setLoading(false);
      return;
    }

    alert("User created. Now login.");
    setLoading(false);
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        position: "relative",
        overflow: "hidden",
        fontFamily: "Arial",
      }}
    >
      {/* 🔥 BACKGROUND GIF */}
      <img
        src="https://image.slidesdocs.com/responsive-images/background/blue-technology-theme-geometric-powerpoint-background_446ec75060__960_540.jpg"
        alt="bg"
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          objectFit: "cover",
          top: 0,
          left: 0,
          zIndex: 0,
        }}
      />

      {/* 🔥 DARK OVERLAY */}
      <div
        style={{
          position: "absolute",
          width: "100%",
          height: "100%",
          background: "rgba(0,0,0,0.5)",
          zIndex: 1,
        }}
      />

      {/* 🔥 LOGIN BOX */}
      <div
        style={{
          position: "relative",
          zIndex: 2,
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.3)",
          width: "320px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Welcome</h2>

        <input
  type="text"
  placeholder="Enter username"
  value={username}
  onChange={(e) => setUsername(e.target.value)}
  style={inputStyle}
/>

<input
  type="password"
  placeholder="Enter secret"
  value={secret}
  onChange={(e) => setSecret(e.target.value)}
  style={inputStyle}
/>

        <button
          onClick={handleLogin}
          disabled={loading}
          style={{
            width: "100%",
            padding: "10px",
            marginBottom: "10px",
            borderRadius: "6px",
            border: "none",
            background: "#0084ff",
            color: "white",
            cursor: "pointer",
            opacity: loading ? 0.6 : 1,
          }}
        >
          Login
        </button>

        <button
  onClick={goToRegister}
  style={{
    marginTop: "10px",
    background: "transparent",
    border: "none",
    color: "#0084ff",
    cursor: "pointer",
  }}
>
  Create new account
</button>
      </div>
    </div>
  );
};

export default Login;