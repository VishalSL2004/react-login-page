import React, { useState } from "react";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);

  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>Welcome Back</h1>
        <p style={styles.subtitle}>Please login to continue</p>

        <input
          type="email"
          placeholder="Email Address"
          style={styles.input}
        />

        <div style={styles.passwordContainer}>
          <input
            type={showPassword ? "text" : "password"}
            placeholder="Password"
            style={styles.passwordInput}
          />

          <button
            onClick={() => setShowPassword(!showPassword)}
            style={styles.showBtn}
          >
            {showPassword ? "Hide" : "Show"}
          </button>
        </div>

        <button style={styles.loginBtn}>Login</button>

        <p style={styles.footerText}>
          Don’t have an account?{" "}
          <span style={styles.signup}>Sign Up</span>
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background:
      "linear-gradient(135deg, rgb(102, 126, 234), rgb(118, 75, 162))",
    fontFamily: "Arial, sans-serif",
  },

  card: {
    width: "350px",
    background: "#fff",
    padding: "40px 30px",
    borderRadius: "20px",
    boxShadow: "0 10px 30px rgba(0,0,0,0.2)",
    textAlign: "center",
  },

  title: {
    margin: 0,
    fontSize: "32px",
    color: "#333",
  },

  subtitle: {
    color: "#777",
    marginBottom: "30px",
  },

  input: {
    width: "100%",
    padding: "14px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid #ddd",
    outline: "none",
    fontSize: "16px",
    boxSizing: "border-box",
  },

  passwordContainer: {
    display: "flex",
    alignItems: "center",
    border: "1px solid #ddd",
    borderRadius: "10px",
    overflow: "hidden",
    marginBottom: "20px",
  },

  passwordInput: {
    flex: 1,
    padding: "14px",
    border: "none",
    outline: "none",
    fontSize: "16px",
  },

  showBtn: {
    border: "none",
    background: "transparent",
    padding: "0 15px",
    cursor: "pointer",
    color: "#667eea",
    fontWeight: "bold",
  },

  loginBtn: {
    width: "100%",
    padding: "14px",
    border: "none",
    borderRadius: "10px",
    background: "linear-gradient(135deg, #667eea, #764ba2)",
    color: "#fff",
    fontSize: "18px",
    cursor: "pointer",
    transition: "0.3s",
  },

  footerText: {
    marginTop: "20px",
    color: "#666",
    fontSize: "14px",
  },

  signup: {
    color: "#667eea",
    fontWeight: "bold",
    cursor: "pointer",
  },
};