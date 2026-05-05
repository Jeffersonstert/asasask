import React from "react";

export default function Templates() {
  return (
    <section className="bg-white py-5">
      <div className="container py-5">
        <div className="d-flex justify-content-between align-items-center mb-5">
          <h2
            className="fw-normal m-0"
            style={{ fontSize: "3.5rem", letterSpacing: "-0.04em" }}
          >
            Comece com um template de
            <br />
            blog
          </h2>
          <button
            className="btn btn-outline-dark rounded-0 px-4 py-3 fw-bold d-flex align-items-center"
            style={{ fontSize: "13px" }}
          >
            <span className="me-2 text-dark">✦</span> CRIE O SEU COM IA
          </button>
        </div>

        <div className="row g-4 flex-nowrap overflow-hidden">
          <div className="col-4">
            <div
              className="w-100 p-5 d-flex flex-column align-items-center justify-content-center text-center"
              style={{ height: "400px", backgroundColor: "#F8EBE2" }}
            >
              <h3
                className="m-0"
                style={{
                  fontFamily: "serif",
                  fontSize: "3rem",
                  color: "#D26343",
                }}
              >
                MERIDEN
              </h3>
              <h3
                className="mb-4"
                style={{
                  fontFamily: "serif",
                  fontSize: "3rem",
                  color: "#D26343",
                }}
              >
                COACHING
              </h3>
              <p
                className="text-uppercase mb-1"
                style={{
                  color: "#D26343",
                  fontSize: "14px",
                  letterSpacing: "1px",
                }}
              >
                Relacionamentos
              </p>
              <p
                className="text-uppercase mb-1"
                style={{
                  color: "#D26343",
                  fontSize: "14px",
                  letterSpacing: "1px",
                }}
              >
                Família
              </p>
              <p
                className="text-uppercase mb-1"
                style={{
                  color: "#D26343",
                  fontSize: "14px",
                  letterSpacing: "1px",
                }}
              >
                Trabalho
              </p>
              <p
                className="text-uppercase mb-5"
                style={{
                  color: "#D26343",
                  fontSize: "14px",
                  letterSpacing: "1px",
                }}
              >
                Vida
              </p>
              <button
                className="btn rounded-pill px-4 py-2"
                style={{
                  border: "1px solid #D26343",
                  color: "#D26343",
                  fontSize: "12px",
                }}
              >
                Trabalhe comigo
              </button>
            </div>
          </div>
          <div className="col-5">
            <div
              className="w-100 p-5 d-flex flex-column justify-content-between"
              style={{
                height: "400px",
                backgroundColor: "#38A34A",
                color: "#1A4D23",
              }}
            >
              <div
                className="d-flex justify-content-end w-100 mb-3"
                style={{ fontSize: "10px" }}
              >
                <span className="mx-2">SERVIÇOS</span>
                <span className="mx-2">QUEM SOMOS</span>
                <span className="mx-2">PERGUNTAS FREQUENTES</span>
                <span className="mx-2">MARCAR CONSULTA</span>
              </div>
              <p
                className="fs-4 mb-5"
                style={{ fontFamily: "serif", lineHeight: "1.4" }}
              >
                Consultores financeiros diretos e honestos. Somos um grupo de
                consultoria financeira dedicado ao planejamento de
                investimentos, gestão de ativos e educação geral financeira.
              </p>
              <h3
                className="fw-bold mb-0"
                style={{ fontSize: "5rem", letterSpacing: "-0.05em" }}
              >
                Cedar Group
              </h3>
            </div>
          </div>
          <div className="col-4">
            <div
              className="w-100 position-relative"
              style={{ height: "400px", backgroundColor: "#F8F5F2" }}
            >
              <div
                className="d-flex justify-content-between p-4 position-absolute w-100 z-1"
                style={{ color: "#C86B63", fontSize: "12px" }}
              >
                <span>Laurie</span>
                <div>
                  <span className="mx-2">Sobre</span>
                  <span className="mx-2">Serviços</span>
                  <span className="mx-2">Blog</span>
                  <span className="mx-2">Contato</span>
                </div>
              </div>
              <div
                className="w-100 h-75"
                style={{
                  backgroundImage:
                    "url([https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop](https://images.unsplash.com/photo-1511285560929-80b456fea0bc?q=80&w=800&auto=format&fit=crop))",
                  backgroundSize: "cover",
                  backgroundPosition: "center top",
                }}
              ></div>
              <div className="w-100 h-25 d-flex align-items-center justify-content-center">
                <h4
                  className="m-0"
                  style={{
                    fontFamily: "serif",
                    fontSize: "2rem",
                    color: "#C86B63",
                  }}
                >
                  Casamentos por Laurie Payton
                </h4>
              </div>
            </div>
          </div>
        </div>

        <div className="d-flex justify-content-end mt-4">
          <a
            href="/"
            className="text-dark fw-bold text-decoration-none"
            style={{ fontSize: "14px", letterSpacing: "1px" }}
          >
            VER TUDO
          </a>
        </div>
      </div>
    </section>
  );
}
