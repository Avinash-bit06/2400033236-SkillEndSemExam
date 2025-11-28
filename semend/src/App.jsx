// App.js
import React from "react";

export default function App() {
  return <CombinedUI />;
}

// All components + UI inside ONE function
function CombinedUI() {

  // Button component
  const Button = ({
    label,
    bgColor = "blue",
    textColor = "white",
    style = {},
  }) => (
    <button
      style={{
        background: bgColor,
        color: textColor,
        border: "none",
        padding: "10px 16px",
        borderRadius: "8px",
        cursor: "pointer",
        ...style,
      }}
    >
      {label}
    </button>
  );

  // Input component
  const Input = ({
    placeholder,
    borderColor = "#ccc",
    textColor = "black",
    type = "text",
  }) => (
    <input
      type={type}
      placeholder={placeholder}
      style={{
        width: "100%",
        padding: "10px",
        borderRadius: "6px",
        border: `1px solid ${borderColor}`,
        color: textColor,
        outline: "none",
        marginBottom: "12px",
      }}
    />
  );

  // Card component
  const Card = ({
    children,
    bgColor = "white",
    textColor = "black",
  }) => (
    <div
      style={{
        background: bgColor,
        color: textColor,
        padding: "20px",
        borderRadius: "12px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
        width: "300px",
      }}
    >
      {children}
    </div>
  );

  // Final UI returned
  return (
    <div
      style={{
        display: "flex",
        gap: "40px",
        padding: "40px",
        justifyContent: "center",
        alignItems: "flex-start",
        background: "#eef2ff",
        minHeight: "100vh",
      }}
    >

      {/* ======= PHASE 1: LOGIN ======= */}
      <Card bgColor="#f9f9ff" textColor="#222">
        <h2 style={{ textAlign: "center" }}>Login</h2>

        <Input placeholder="Username" borderColor="blue" textColor="#003366" />
        <Input placeholder="Password" type="password" borderColor="green" textColor="#003300" />

        <Button
          label="Login"
          bgColor="black"
          textColor="white"
          style={{ width: "100%", marginTop: "10px" }}
        />
      </Card>

      {/* ======= PHASE 2: PRODUCT CARD ======= */}
      <Card bgColor="#1a2330" textColor="#ffffff">
        <h3>Wireless Headphones</h3>

        <p style={{ color: "#d0d7e7" }}>
          High-quality bass with 30 hrs battery life.
        </p>

        <div style={{ display: "flex", gap: "10px" }}>
          <Button label="Buy Now" bgColor="yellow" textColor="black" />
          <Button
            label="Wishlist"
            bgColor="transparent"
            textColor="#fff"
            style={{ border: "1px solid #fff" }}
          />
        </div>

        <p style={{ marginTop: "10px", fontSize: "12px", color: "#a8b2c9" }}>
          In stock • Ships in 2 days
        </p>
      </Card>

    </div>
  );
}
