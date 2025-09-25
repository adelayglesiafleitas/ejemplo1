import React from "react";
import "./LoginCard.css";

export default function LoginCard({ variant }) {
  const styles = {
    "dark-professional": {
      card: {
        background: "rgba(0,0,0,0.7)",
        color: "#fff",
        border: "1px solid #6A0FBF",
        boxShadow: "0 0 20px #6A0FBF",
      },
      input: {
        background: "rgba(0,0,0,0.3)",
        border: "1px solid #444",
        color: "#fff",
      },
      button: { background: "#6A0FBF", color: "#fff", borderRadius: "8px" },
    },
    "medium-style": {
      card: {
        background: "#fff",
        color: "#000",
        border: "1px solid #E0E0E0",
        boxShadow: "0 0 5px rgba(0,0,0,0.05)",
      },
      input: { background: "#fff", border: "1px solid #E0E0E0", color: "#000" },
      button: { background: "#000", color: "#fff", borderRadius: "20px" },
    },
    "slack-style": {
      card: {
        background: "#3f0e40",
        color: "#fff",
        border: "1px solid #4a154b",
        boxShadow: "0 0 10px rgba(0,0,0,0.2)",
      },
      input: {
        background: "#4a154b",
        border: "1px solid #6a1b9a",
        color: "#fff",
      },
      button: {
        background: "#4a154b",
        color: "#fff",
        borderRadius: "4px",
        border: "1px solid #3f0e40",
      },
    },
    "apple-style": {
      card: {
        background: "#fff",
        color: "#111",
        border: "1px solid #e0e0e0",
        boxShadow: "0 4px 15px rgba(0,0,0,0.05)",
      },
      input: { background: "#f9f9f9", border: "1px solid #ccc", color: "#111" },
      button: { background: "#007aff", color: "#fff", borderRadius: "12px" },
    },
    accessible: {
      card: {
        background: "#ffffff",
        color: "#0b0c0c",
        border: "2px solid #0b0c0c",
        borderRadius: "4px",
        fontFamily: "Arial, sans-serif",
        padding: "30px",
        outline: "none",
      },
      input: {
        background: "#ffffff",
        color: "#0b0c0c",
        border: "2px solid #0b0c0c",
        borderRadius: "4px",
        padding: "12px",
        width: "100%",
        fontSize: "16px",
      },
      button: {
        background: "#005ea5",
        color: "#fff",
        borderRadius: "4px",
        fontWeight: "bold",
        padding: "12px 20px",
        fontSize: "16px",
        border: "none",
        cursor: "pointer",
      },
    },
    default: {
      card: {},
      input: {},
      button: {},
    },
  };

  const style = styles[variant] || styles["default"];

  return (
    <div className={`login-card ${variant}`} style={style.card}>
      <h2>Sign In</h2>
      <input type="text" placeholder="Username" style={style.input} />
      <input type="password" placeholder="Password" style={style.input} />
      <button style={style.button}>Login</button>
    </div>
  );
}
