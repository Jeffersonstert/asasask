import React from "react";

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: "#0A0A0A", borderTop: "1px solid #222" }}
      className="text-white py-5"
    >
      <div className="container py-5">
        <div className="row mb-5 pb-5 border-bottom border-dark">
          <div className="col-md-3 mb-4">
            <a
              className="text-white text-decoration-none d-flex align-items-center fw-bold mb-4"
              href="/"
              style={{ letterSpacing: "2px" }}
            >
              <svg
                width="24"
                height="24"
                viewBox="0 0 24 24"
                fill="none"
                xmlns="[http://www.w3.org/2000/svg](http://www.w3.org/2000/svg)"
                className="me-2"
              >
                <path
                  fillRule="evenodd"
                  clipRule="evenodd"
                  d="M12 24C18.6274 24 24 18.6274 24 12C24 5.37258 18.6274 0 12 0C5.37258 0 0 5.37258 0 12C0 18.6274 5.37258 24 12 24ZM6.60254 11.2335L10.643 7.19299C11.5816 6.25444 13.1033 6.25444 14.0419 7.19299L16.0823 9.23337C16.3166 9.4677 16.3166 9.84758 16.0823 10.0819L12.0419 14.1224C11.1033 15.061 9.58165 15.061 8.64309 14.1224L6.60254 12.0819C6.36821 11.8476 6.36821 11.4677 6.60254 11.2335ZM17.4965 12.8073L13.456 16.8478C12.5175 17.7864 10.9958 17.7864 10.0573 16.8478L8.01675 14.8073C7.78243 14.573 7.78243 14.1931 8.01675 13.9588L12.0573 9.91823C12.9958 8.97967 14.5175 8.97967 15.456 9.91823L17.4965 11.9588C17.7309 12.1931 17.7309 12.573 17.4965 12.8073Z"
                  fill="white"
                />
              </svg>
            </a>
            <h4 className="fw-normal mt-5 pt-3" style={{ fontSize: "1.5rem" }}>
              Um site faz acontecer
            </h4>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-4" style={{ fontSize: "12px" }}>
              Produtos
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Templates de site
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Sites
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Domínios
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Construtor de sites (com IA)
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Design Inteligente
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Lojas on-line
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Serviços
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-4" style={{ fontSize: "12px" }}>
              Soluções
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Serviços criativos
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Serviços profissionais
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Educação e treino
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Beleza
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Esportes e fitness
                </a>
              </li>
            </ul>

            <h6 className="fw-bold mb-4 mt-5" style={{ fontSize: "12px" }}>
              Recursos
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Exemplos de clientes
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Squarespace Collection
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-4" style={{ fontSize: "12px" }}>
              Do Squarespace
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Acuity Scheduling
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Bio Sites
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Unfold
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Campanhas por e-mail
                </a>
              </li>
            </ul>

            <h6 className="fw-bold mb-4 mt-5" style={{ fontSize: "12px" }}>
              Programas
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Circle
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Afiliados
                </a>
              </li>
            </ul>
          </div>

          <div className="col-md-2 mb-4">
            <h6 className="fw-bold mb-4" style={{ fontSize: "12px" }}>
              Empresa
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Sobre
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Carreiras
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Nossa marca
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Acessibilidade
                </a>
              </li>
            </ul>

            <h6 className="fw-bold mb-4 mt-5" style={{ fontSize: "12px" }}>
              Siga a gente
            </h6>
            <ul
              className="list-unstyled"
              style={{ fontSize: "13px", lineHeight: "2.2" }}
            >
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  Instagram
                </a>
              </li>
              <li>
                <a
                  href="/"
                  className="text-white text-decoration-none"
                  style={{ opacity: 0.7 }}
                >
                  YouTube
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="d-flex justify-content-between align-items-center mt-4">
          <div className="d-flex align-items-center">
            <span className="me-4 fw-bold" style={{ fontSize: "12px" }}>
              🌐 Português ∨
            </span>
            <span className="fw-bold" style={{ fontSize: "12px" }}>
              R$ BRL ∨
            </span>
          </div>
          <div
            className="d-flex gap-4"
            style={{ fontSize: "11px", opacity: 0.7 }}
          >
            <a href="/" className="text-white text-decoration-none">
              Termos
            </a>
            <a href="/" className="text-white text-decoration-none">
              Privacidade
            </a>
            <a href="/" className="text-white text-decoration-none">
              Preferências de Cookies
            </a>
            <a href="/" className="text-white text-decoration-none">
              Medidas de segurança
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
