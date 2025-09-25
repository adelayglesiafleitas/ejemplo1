import React, { useState } from "react";
import LoginCard from "./components/LoginCard";
import "./App.css";

function App() {
  const [variant, setVariant] = useState("apple-style");
  const [darkMode, setDarkMode] = useState(false);

  const variants = [
    "dark-professional",
    "medium-style",
    "slack-style",
    "apple-style",
    "accessible",
  ];

  return (
    <div className={`app ${darkMode ? "dark" : ""}`}>
      {/* Header */}
      <header className="header">
        <h1>Hiralo</h1>
        <button
          className="dark-mode-btn"
          onClick={() => setDarkMode(!darkMode)}
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>
      </header>

      <main className="content">
        {/* Botones de variantes */}
        <div className="buttons">
          {variants.map((v) => (
            <button
              key={v}
              className={`${v === variant ? `active ${v}` : ""}`}
              onClick={() => setVariant(v)}
            >
              {v}
            </button>
          ))}
        </div>

        {/* LoginCard */}
        <LoginCard variant={variant} />
      </main>
    </div>
  );
}

export default App;
