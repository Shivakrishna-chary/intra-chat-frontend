import { useState } from "react";
import { API_BASE_URL } from "./config";

const Register = ({ goToLogin }) => {
  const [step, setStep] = useState(1);

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [secret, setSecret] = useState("");
  const [confirm, setConfirm] = useState("");

  const [loading, setLoading] = useState(false);

  // 🔥 SEND OTP
  const sendOtp = async () => {
    if (!username || !email) return;

    setLoading(true);

    await fetch(
      `${API_BASE_URL}/api/auth/send-otp?email=${email}`,
      { method: "POST" }
    );

    setStep(2);
    setLoading(false);
  };

  // 🔥 VERIFY OTP
  const verifyOtp = async () => {
    setLoading(true);

    const res = await fetch(
      `${API_BASE_URL}/api/auth/verify-otp?email=${email}&otp=${otp}`,
      { method: "POST" }
    );

    if (!res.ok) {
      alert("Invalid OTP");
      setLoading(false);
      return;
    }

    setStep(3);
    setLoading(false);
  };

  // 🔥 REGISTER
  const register = async () => {
    if (secret !== confirm) {
      alert("Secrets do not match");
      return;
    }

    setLoading(true);

    const res = await fetch(
      `${API_BASE_URL}/api/auth/register?username=${username}&email=${email}&secret=${secret}`,
      { method: "POST" }
    );

    if (!res.ok) {
      alert("Username already exists");
      setLoading(false);
      return;
    }

    alert("Account created!");
    goToLogin();
  };

  return (
    <div
      style={{
        height: "100vh",
        width: "100vw",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#efeae2",
      }}
    >
      <div
        style={{
          background: "white",
          padding: "30px",
          borderRadius: "12px",
          boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
          width: "320px",
          textAlign: "center",
        }}
      >
        <h2 style={{ marginBottom: "20px" }}>Create Account</h2>

        {/* STEP 1 */}
        {step === 1 && (
          <>
            <input
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              style={inputStyle}
            />

            <input
              placeholder="Email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              style={inputStyle}
            />

            <button
              onClick={sendOtp}
              disabled={loading}
              style={primaryBtn}
            >
              Send Code
            </button>
          </>
        )}

        {/* STEP 2 */}
        {step === 2 && (
          <>
            <input
              placeholder="Enter OTP"
              value={otp}
              onChange={(e) => setOtp(e.target.value)}
              style={inputStyle}
            />

            <button
              onClick={verifyOtp}
              disabled={loading}
              style={primaryBtn}
            >
              Verify Code
            </button>
          </>
        )}

        {/* STEP 3 */}
        {step === 3 && (
          <>
            <input
              type="password"
              placeholder="Secret"
              value={secret}
              onChange={(e) => setSecret(e.target.value)}
              style={inputStyle}
            />

            <input
              type="password"
              placeholder="Confirm Secret"
              value={confirm}
              onChange={(e) => setConfirm(e.target.value)}
              style={inputStyle}
            />

            <button
              onClick={register}
              disabled={loading}
              style={primaryBtn}
            >
              Create Account
            </button>
          </>
        )}

        {/* BACK */}
        <button
          onClick={goToLogin}
          style={{
            marginTop: "15px",
            background: "transparent",
            border: "none",
            color: "#0084ff",
            cursor: "pointer",
          }}
        >
          Back to Login
        </button>
      </div>
    </div>
  );
};

// 🔥 REUSABLE STYLES
const inputStyle = {
  width: "100%",
  padding: "10px",
  marginBottom: "12px",
  borderRadius: "6px",
  border: "1px solid #ccc",
};

const primaryBtn = {
  width: "100%",
  padding: "10px",
  borderRadius: "6px",
  border: "none",
  background: "#0084ff",
  color: "white",
  cursor: "pointer",
};

export default Register;