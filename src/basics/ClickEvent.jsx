import React, { useState } from "react";

function ClickEvent() {
  const [message, setMessage] = useState("Click the button!");

  const handleClick = () => {
    setMessage("🎉 Button clicked! Great job!");
  };

  const containerStyle = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    height: "100vh",           // Full viewport height
    width: "100vw",            // Full viewport width
    background: "linear-gradient(135deg, #f6d365, #fda085)",
    fontFamily: "'Segoe UI', Tahoma, Geneva, Verdana, sans-serif",
    margin: 0,                 // Remove default margin
  };

  const boxStyle = {
    backgroundColor: "white",
    padding: "40px 60px",
    borderRadius: "20px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
    textAlign: "center",
    transition: "transform 0.2s",
    minWidth: "300px",
  };

  const headingStyle = {
    color: "#333",
    marginBottom: "30px",
    fontSize: "24px",
  };

  const buttonStyle = {
    backgroundColor: "#ff7f50",
    color: "white",
    border: "none",
    padding: "15px 35px",
    fontSize: "18px",
    borderRadius: "50px",
    cursor: "pointer",
    boxShadow: "0 5px 15px rgba(0,0,0,0.2)",
    transition: "all 0.3s ease",
  };

  return (
    <div style={containerStyle}>
      <div style={boxStyle}>
        <h2 style={headingStyle}>{message}</h2>
        <button
          style={buttonStyle}
          onMouseOver={(e) => {
            e.target.style.backgroundColor = "#ff4500";
            e.target.style.transform = "scale(1.1)";
          }}
          onMouseOut={(e) => {
            e.target.style.backgroundColor = "#ff7f50";
            e.target.style.transform = "scale(1)";
          }}
          onClick={handleClick}
        >
          Click Me
        </button>
      </div>
    </div>
  );
}

export default ClickEvent;
