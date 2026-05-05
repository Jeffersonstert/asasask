import React from "react";

export default function TopNav() {
  return (
    <nav className="navbar navbar-expand-lg navbar-dark bg-transparent fixed-top pt-4 px-4 z-3">
      <div className="container-fluid">
        <a
          className="navbar-brand d-flex align-items-center fw-bold fs-5"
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
          SQUARESPACE
        </a>
        <div className="collapse navbar-collapse justify-content-center">
          <ul className="navbar-nav">
            <li className="nav-item mx-3">
              <a
                className="nav-link text-white fw-semibold"
                style={{ fontSize: "13px" }}
                href="/"
              >
                PRODUTOS <span style={{ fontSize: "10px" }}>▼</span>
              </a>
            </li>
            <li className="nav-item mx-3">
              <a
                className="nav-link text-white fw-semibold"
                style={{ fontSize: "13px" }}
                href="/"
              >
                SOLUÇÕES <span style={{ fontSize: "10px" }}>▼</span>
              </a>
            </li>
            <li className="nav-item mx-3">
              <a
                className="nav-link text-white fw-semibold"
                style={{ fontSize: "13px" }}
                href="/"
              >
                RECURSOS <span style={{ fontSize: "10px" }}>▼</span>
              </a>
            </li>
          </ul>
        </div>
        <div className="d-flex align-items-center">
          <a
            href="/"
            className="text-white text-decoration-none fw-semibold me-4"
            style={{ fontSize: "13px" }}
          >
            FAZER LOGIN
          </a>
          <button
            className="btn btn-light rounded-0 px-4 py-3 fw-bold"
            style={{ fontSize: "13px" }}
          >
            COMECE AGORA
          </button>
        </div>
      </div>
    </nav>
  );
}
