import React from "react";

export default function AccordionAndCTA() {
  return (
    <section className="bg-black text-white py-5">
      <div className="container py-5 mt-5">
        <div
          className="border-bottom border-secondary pb-4 mb-4 d-flex justify-content-between align-items-center"
          style={{ cursor: "pointer" }}
        >
          <h2
            className="m-0 fw-normal"
            style={{ fontSize: "3.5rem", letterSpacing: "-0.04em" }}
          >
            Como montar um blog
          </h2>
          <span className="fs-2">+</span>
        </div>
        <div
          className="border-bottom border-secondary pb-4 mb-4 d-flex justify-content-between align-items-center"
          style={{ cursor: "pointer" }}
        >
          <h2
            className="m-0 fw-normal"
            style={{ fontSize: "3.5rem", letterSpacing: "-0.04em" }}
          >
            Perguntas frequentes
          </h2>
          <span className="fs-2">+</span>
        </div>
        <div
          className="border-bottom border-secondary pb-4 mb-5 d-flex justify-content-between align-items-center"
          style={{ cursor: "pointer" }}
        >
          <h2
            className="m-0 fw-normal"
            style={{ fontSize: "3.5rem", letterSpacing: "-0.04em" }}
          >
            Suporte 24 horas
          </h2>
          <span className="fs-2">+</span>
        </div>

        <div className="text-center mt-5 pt-5 pb-5">
          <h1
            className="fw-normal mb-5"
            style={{
              fontSize: "6rem",
              letterSpacing: "-0.05em",
              lineHeight: "0.9",
            }}
          >
            Faça a avaliação
            <br />
            gratuita de um site
          </h1>
          <button
            className="btn btn-light rounded-0 px-5 py-3 fw-bold mt-4"
            style={{ fontSize: "14px", letterSpacing: "1px" }}
          >
            COMECE AGORA
          </button>
        </div>
      </div>
    </section>
  );
}
