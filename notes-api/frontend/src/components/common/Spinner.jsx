// src/components/common/Spinner.jsx
import React from "react";

const Spinner = ({ fullscreen = false, size = 32 }) => {
  const spinnerStyle = {
    width: size,
    height: size,
    border: `3px solid rgba(124, 106, 247, 0.2)`,
    borderTopColor: "#7c6af7",
    borderRadius: "50%",
    animation: "spin 0.7s linear infinite",
  };

  if (fullscreen) {
    return (
      <div
        style={{
          height: "100vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--bg-primary)",
        }}
      >
        <div style={spinnerStyle} />
      </div>
    );
  }

  return <div style={spinnerStyle} />;
};

export default Spinner;
