import React from "react";

export default function SubNav() {
  return (
    <div
      className="d-flex justify-content-center"
      style={{
        backgroundColor: "#111",
        marginTop: "-40px",
        position: "relative",
        zIndex: 3,
      }}
    >
      <div
        className="d-flex rounded-pill px-4 py-3"
        style={{
          backgroundColor: "rgba(255,255,255,0.08)",
          backdropFilter: "blur(10px)",
        }}
      >
        <a
          href="/"
          className="text-white text-decoration-none mx-3"
          style={{ fontSize: "14px" }}
        >
          Templates
        </a>
        <a
          href="/"
          className="text-white text-decoration-none mx-3"
          style={{ fontSize: "14px", opacity: 0.7 }}
        >
          Recursos
        </a>
        <a
          href="/"
          className="text-white text-decoration-none mx-3"
          style={{ fontSize: "14px", opacity: 0.7 }}
        >
          Marketing
        </a>
        <a
          href="/"
          className="text-white text-decoration-none mx-3"
          style={{ fontSize: "14px", opacity: 0.7 }}
        >
          Monetização
        </a>
      </div>
    </div>
  );
}
