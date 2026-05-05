import React from "react";

export default function Hero() {
  return (
    <section
      className="position-relative d-flex align-items-center justify-content-center text-white"
      style={{
        minHeight: "100vh",
        backgroundColor: "#111",
        overflow: "hidden",
      }}
    >
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          backgroundImage:
            "url([https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop](https://images.unsplash.com/photo-1581009146145-b5ef050c2e1e?q=80&w=2070&auto=format&fit=crop))",
          backgroundSize: "cover",
          backgroundPosition: "center",
          opacity: 0.4,
        }}
      ></div>
      <div
        className="position-absolute top-0 start-0 w-100 h-100"
        style={{
          background:
            "linear-gradient(to bottom, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.2) 50%, rgba(17,17,17,1) 100%)",
        }}
      ></div>

      <div
        className="container position-relative z-2 text-center"
        style={{ marginTop: "-10vh" }}
      >
        <p className="mb-3" style={{ fontSize: "1.2rem", fontWeight: "400" }}>
          Plataforma de blogs
        </p>
        <h1
          className="mb-5"
          style={{
            fontSize: "5.5rem",
            letterSpacing: "-0.04em",
            fontWeight: "500",
          }}
        >
          Crie um blog de destaque
        </h1>
        <button
          className="btn btn-light rounded-0 px-5 py-3 fw-bold mt-2"
          style={{ fontSize: "13px", letterSpacing: "1px" }}
        >
          COMECE AGORA
        </button>
      </div>
    </section>
  );
}
