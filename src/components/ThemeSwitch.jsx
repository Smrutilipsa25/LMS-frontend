import React, { useState, useEffect } from "react";

function ThemeSwitch() {
  const [darkMode, setDarkMode] = useState(false);

  useEffect(() => {
    document.body.style.backgroundColor = darkMode ? "black" : "white";
    document.body.style.color = darkMode ? "white" : "black";
  }, [darkMode]);

  return (
    <div
      onClick={() => setDarkMode(!darkMode)}
      style={{
        position: "fixed",
        top: "20px",
        left: "600px",
        width: "60px",
        height: "30px",
        borderRadius: "30px",
        backgroundColor: darkMode ? "#4a90e2" : "#ccc",
        display: "flex",
        alignItems: "center",
        padding: "3px",
        cursor: "pointer",
        transition: "background-color 0.3s ease"
      }}
    >
      <div
        style={{
          width: "24px",
          height: "24px",
          borderRadius: "50%",
          backgroundColor: "white",
          transform: darkMode ? "translateX(30px)" : "translateX(0)",
          transition: "transform 0.3s ease"
        }}
      />
    </div>
  );
}

export default ThemeSwitch;
