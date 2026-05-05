import React from "react";

export default function DashboardMockup() {
  return (
    <section style={{ backgroundColor: "#111", paddingBottom: "100px" }}>
      <div className="container pt-5">
        <div
          className="rounded-4 overflow-hidden shadow-lg d-flex"
          style={{ minHeight: "700px", backgroundColor: "#1A1E23" }}
        >
          <div
            className="bg-white"
            style={{ width: "280px", padding: "30px 20px" }}
          >
            <div className="d-flex align-items-center mb-4">
              <span className="text-muted" style={{ fontSize: "12px" }}>
                &lt; PAGES
              </span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <h5 className="fw-bold m-0">Blog</h5>
              <span style={{ cursor: "pointer" }}>⚙️</span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-4 py-2 border-bottom">
              <span className="fw-semibold" style={{ fontSize: "14px" }}>
                Selling Tools
              </span>
              <span className="text-muted">∨</span>
            </div>
            <div className="d-flex justify-content-between align-items-center mb-4">
              <span className="fw-bold" style={{ fontSize: "14px" }}>
                Blog Content
              </span>
              <div
                className="rounded-circle bg-light d-flex align-items-center justify-content-center"
                style={{ width: "24px", height: "24px", cursor: "pointer" }}
              >
                +
              </div>
            </div>
            <div className="bg-light rounded px-3 py-2 mb-4 d-flex align-items-center">
              <span className="me-2 text-muted">🔍</span>
              <input
                type="text"
                placeholder="Search"
                className="border-0 bg-transparent"
                style={{ outline: "none", width: "100%", fontSize: "14px" }}
              />
            </div>
            <div className="mb-4">
              <span className="text-muted" style={{ fontSize: "12px" }}>
                All ∨
              </span>
            </div>
            <div className="d-flex align-items-center mb-3">
              <span className="me-2">📄</span>
              <span className="fw-semibold" style={{ fontSize: "13px" }}>
                Blog Overview
              </span>
            </div>

            <div
              className="d-flex align-items-center p-2 rounded"
              style={{ backgroundColor: "#f0f0f0" }}
            >
              <div
                className="border border-secondary rounded-1 me-2"
                style={{ width: "12px", height: "12px" }}
              ></div>
              <div
                className="bg-dark rounded me-3"
                style={{
                  width: "32px",
                  height: "32px",
                  backgroundImage:
                    "url([https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=100&auto=format&fit=crop](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=100&auto=format&fit=crop))",
                  backgroundSize: "cover",
                }}
              ></div>
              <div className="flex-grow-1">
                <div className="fw-bold" style={{ fontSize: "12px" }}>
                  Weights 101
                </div>
                <div className="text-muted" style={{ fontSize: "10px" }}>
                  Today 4:32 pm
                </div>
              </div>
              <span
                className="badge bg-white text-dark border ms-2"
                style={{ fontSize: "9px" }}
              >
                DRAFT
              </span>
            </div>

            <div className="d-flex align-items-center p-2 rounded mt-2">
              <div
                className="border border-secondary rounded-1 me-2"
                style={{ width: "12px", height: "12px" }}
              ></div>
              <div
                className="bg-dark rounded me-3"
                style={{
                  width: "32px",
                  height: "32px",
                  backgroundImage:
                    "url([https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=100&auto=format&fit=crop](https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=100&auto=format&fit=crop))",
                  backgroundSize: "cover",
                }}
              ></div>
              <div className="flex-grow-1">
                <div className="fw-bold" style={{ fontSize: "12px" }}>
                  Quick 15 Workout
                </div>
                <div className="text-muted" style={{ fontSize: "10px" }}>
                  Yesterday 12:25 pm
                </div>
              </div>
            </div>

            <div className="d-flex align-items-center p-2 rounded mt-2">
              <div
                className="border border-secondary rounded-1 me-2"
                style={{ width: "12px", height: "12px" }}
              ></div>
              <div
                className="bg-dark rounded me-3"
                style={{
                  width: "32px",
                  height: "32px",
                  backgroundImage:
                    "url([https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=100&auto=format&fit=crop](https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=100&auto=format&fit=crop))",
                  backgroundSize: "cover",
                }}
              ></div>
              <div className="flex-grow-1">
                <div className="fw-bold" style={{ fontSize: "12px" }}>
                  Meal Prep Ideas
                </div>
                <div className="text-muted" style={{ fontSize: "10px" }}>
                  08/28 11:30 pm
                </div>
              </div>
            </div>
          </div>

          <div
            className="flex-grow-1 position-relative"
            style={{ padding: "40px 60px" }}
          >
            <div className="d-flex justify-content-between align-items-center mb-5 text-white">
              <h2
                className="m-0"
                style={{
                  fontFamily: "Impact, sans-serif",
                  letterSpacing: "1px",
                }}
              >
                THE FITNESS GURU
              </h2>
              <div className="d-flex align-items-center">
                <a
                  href="/"
                  className="text-white text-decoration-none mx-3"
                  style={{ fontSize: "12px", letterSpacing: "1px" }}
                >
                  BLOG
                </a>
                <a
                  href="/"
                  className="text-white text-decoration-none mx-3"
                  style={{ fontSize: "12px", letterSpacing: "1px" }}
                >
                  COURSES
                </a>
                <a
                  href="/"
                  className="text-white text-decoration-none mx-3"
                  style={{ fontSize: "12px", letterSpacing: "1px" }}
                >
                  ABOUT
                </a>
                <button
                  className="btn btn-outline-light rounded-0 px-4 py-2 ms-4 text-uppercase"
                  style={{ fontSize: "11px", letterSpacing: "1px" }}
                >
                  Book Session
                </button>
              </div>
            </div>

            <div className="row g-4">
              <div className="col-6">
                <div
                  className="w-100"
                  style={{
                    height: "300px",
                    backgroundImage:
                      "url([https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop))",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>
                <p
                  className="text-white mt-3 mb-1"
                  style={{ fontSize: "10px" }}
                >
                  10/02
                </p>
                <h4
                  className="text-white text-uppercase"
                  style={{
                    fontFamily: "Impact, sans-serif",
                    letterSpacing: "1px",
                  }}
                >
                  BENEFITS OF QUICK WORKOUTS
                </h4>
              </div>
              <div className="col-6">
                <div
                  className="w-100"
                  style={{
                    height: "300px",
                    backgroundImage:
                      "url([https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop](https://images.unsplash.com/photo-1490645935967-10de6ba17061?q=80&w=800&auto=format&fit=crop))",
                    backgroundSize: "cover",
                    backgroundPosition: "center",
                  }}
                ></div>
                <p
                  className="text-white mt-3 mb-1"
                  style={{ fontSize: "10px" }}
                >
                  08/28
                </p>
                <h4
                  className="text-white text-uppercase"
                  style={{
                    fontFamily: "Impact, sans-serif",
                    letterSpacing: "1px",
                  }}
                >
                  MEAL PREP IDEAS
                </h4>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
