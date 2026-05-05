import React from "react";

export default function FeaturesGrid() {
  return (
    <section style={{ backgroundColor: "#181A1F" }} className="py-5">
      <div className="container py-5 mt-5">
        <div className="row mb-5 pb-4">
          <div className="col-md-5">
            <h2
              className="text-white fw-normal"
              style={{
                fontSize: "3rem",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
              }}
            >
              As melhores ferramentas de blog para qualquer tema
            </h2>
          </div>
          <div className="col-md-5 offset-md-2 d-flex flex-column justify-content-center align-items-start">
            <p
              className="text-white"
              style={{ fontSize: "1.1rem", opacity: 0.9 }}
            >
              Para manter a atenção dos leitores, conte com layouts de blog
              feitos por profissionais e voltados para aparelhos móveis. Angarie
              seguidores ou use paywall no seu conteúdo para gerar receita.
            </p>
            <button
              className="btn btn-outline-light rounded-0 px-4 py-3 mt-3 text-uppercase fw-bold"
              style={{ fontSize: "12px", letterSpacing: "1px" }}
            >
              Comece Agora
            </button>
          </div>
        </div>

        <div className="row g-4 mb-4">
          <div className="col-md-6">
            <div
              className="rounded-4 overflow-hidden position-relative h-100"
              style={{ backgroundColor: "#22252A", minHeight: "550px" }}
            >
              <div className="p-5 pb-0 text-white">
                <h3 className="fw-normal mb-3" style={{ fontSize: "2rem" }}>
                  Crie, publique e gerencie conteúdo
                </h3>
                <p style={{ opacity: 0.8, fontSize: "1.1rem" }}>
                  Use o CMS e o painel central integrados para publicar e
                  gerenciar os artigos do blog. Agende as publicações, veja
                  análises de dados e gerencie os colaboradores.
                </p>
              </div>
              <div className="position-absolute bottom-0 start-0 w-100 p-5 d-flex justify-content-center">
                <div
                  className="bg-white rounded-4 shadow-lg p-3 w-75 position-relative"
                  style={{ top: "40px" }}
                >
                  <div className="d-flex justify-content-between align-items-center mb-4">
                    <h5 className="fw-bold m-0 text-dark">Blog</h5>
                    <span className="text-dark">⚙️</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center mb-4 pb-3 border-bottom text-dark">
                    <span className="fw-semibold">Selling Tools</span>
                    <span>∨</span>
                  </div>
                  <div className="d-flex justify-content-between align-items-center text-dark">
                    <span className="fw-bold">Blog Content</span>
                    <div
                      className="rounded-circle bg-light d-flex align-items-center justify-content-center border"
                      style={{ width: "28px", height: "28px" }}
                    >
                      +
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div
              className="rounded-4 overflow-hidden position-relative h-100"
              style={{ backgroundColor: "#2B3036", minHeight: "550px" }}
            >
              <div className="p-5 pb-0 text-white">
                <h3 className="fw-normal mb-3" style={{ fontSize: "2rem" }}>
                  Use as ferramentas de edição de sites de arrastar e soltar
                  para controlar seu design
                </h3>
                <p style={{ opacity: 0.8, fontSize: "1.1rem" }}>
                  Com os templates flexíveis de blog e as ferramentas intuitivas
                  do Editor Intuitivo, você controla o visual do seu blog.
                </p>
              </div>
              <div
                className="position-absolute bottom-0 end-0 w-100 pe-0 d-flex justify-content-end"
                style={{ top: "250px" }}
              >
                <div className="bg-dark rounded-start-4 shadow-lg overflow-hidden w-100 ms-5 border border-secondary border-end-0 border-bottom-0">
                  <div
                    className="bg-light px-3 py-2 d-flex align-items-center"
                    style={{ fontSize: "10px" }}
                  >
                    <span className="me-2 fw-bold">SAVE</span>
                    <span className="me-3">EDIT</span>
                    <span>▣ ▦</span>
                  </div>
                  <div
                    className="p-0 position-relative w-100 h-100"
                    style={{
                      backgroundImage:
                        "url([https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop](https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=800&auto=format&fit=crop))",
                      backgroundSize: "cover",
                      backgroundPosition: "center",
                    }}
                  >
                    <div className="position-absolute bottom-0 start-0 p-4 w-100">
                      <div className="border border-primary border-2 p-2 d-inline-block">
                        <h2
                          className="text-white m-0 text-uppercase"
                          style={{
                            fontFamily: "Impact, sans-serif",
                            fontSize: "3rem",
                            letterSpacing: "2px",
                          }}
                        >
                          WEIGHTS 101
                        </h2>
                        <div
                          className="position-absolute bg-white border border-primary"
                          style={{
                            width: "8px",
                            height: "8px",
                            bottom: "-4px",
                            right: "-4px",
                          }}
                        ></div>
                        <div
                          className="position-absolute bg-white border border-primary"
                          style={{
                            width: "8px",
                            height: "8px",
                            top: "-4px",
                            left: "-4px",
                          }}
                        ></div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className="row mt-5 pt-5 mb-5 pb-4">
          <div className="col-md-5">
            <h2
              className="text-white fw-normal"
              style={{
                fontSize: "3rem",
                lineHeight: "1.1",
                letterSpacing: "-0.03em",
              }}
            >
              Recursos para chegar ao público certo
            </h2>
          </div>
          <div className="col-md-5 offset-md-2 d-flex flex-column justify-content-center align-items-start">
            <p
              className="text-white"
              style={{ fontSize: "1.1rem", opacity: 0.9 }}
            >
              Com as abrangentes ferramentas e análises de marketing, você
              apresenta seu conteúdo ao público certo e identifica o que está
              funcionando.
            </p>
            <button
              className="btn btn-outline-light rounded-0 px-4 py-3 mt-3 text-uppercase fw-bold"
              style={{ fontSize: "12px", letterSpacing: "1px" }}
            >
              Comece Agora
            </button>
          </div>
        </div>

        <div className="row g-4">
          <div className="col-md-6">
            <div
              className="rounded-4 overflow-hidden position-relative h-100"
              style={{ backgroundColor: "#26221E", minHeight: "550px" }}
            >
              <div
                className="position-absolute top-0 start-0 w-100 h-100"
                style={{
                  backgroundImage:
                    "url([https://images.unsplash.com/photo-1584735174965-c7c47d70eb59?q=80&w=800&auto=format&fit=crop](https://images.unsplash.com/photo-1584735174965-c7c47d70eb59?q=80&w=800&auto=format&fit=crop))",
                  backgroundSize: "cover",
                  opacity: 0.5,
                }}
              ></div>
              <div className="p-5 pb-0 text-white position-relative z-1">
                <h3 className="fw-normal mb-3" style={{ fontSize: "2rem" }}>
                  Métricas para orientar a estratégia do seu blog
                </h3>
                <p style={{ opacity: 0.9, fontSize: "1.1rem" }}>
                  Use o Squarespace Analytics para monitorar as métricas de
                  tráfego e de envolvimento e saber quais publicações atraem
                  mais público.
                </p>
              </div>
              <div className="position-absolute bottom-0 start-0 w-100 p-5 z-1">
                <div className="bg-white rounded-4 p-4 d-inline-block shadow-lg">
                  <p
                    className="text-muted text-uppercase fw-bold mb-1"
                    style={{ fontSize: "11px", letterSpacing: "1px" }}
                  >
                    Visits
                  </p>
                  <h2
                    className="text-dark fw-bold mb-1"
                    style={{ fontSize: "3.5rem", letterSpacing: "-2px" }}
                  >
                    3,103
                  </h2>
                  <p
                    className="text-dark fw-bold m-0"
                    style={{ fontSize: "14px" }}
                  >
                    +22% mo/mo
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="col-md-6">
            <div
              className="rounded-4 overflow-hidden position-relative h-100"
              style={{ backgroundColor: "#3A3831", minHeight: "550px" }}
            >
              <div className="p-5 pb-0 text-white position-relative z-1">
                <h3 className="fw-normal mb-3" style={{ fontSize: "2rem" }}>
                  Marketing e SEO para divulgar seu blog
                </h3>
                <p style={{ opacity: 0.9, fontSize: "1.1rem" }}>
                  Quer gerar tráfego para o seu blog? Conte com as ferramentas
                  integradas de SEO e AIO, além da sincronização com as mídias
                  sociais e as newsletters por e-mail.
                </p>
              </div>
              <div className="position-absolute bottom-0 end-0 w-100 p-5 pb-0 pe-0 d-flex justify-content-end z-1">
                <div
                  className="bg-light rounded-top-4 p-3 shadow-lg"
                  style={{ width: "80%", height: "250px" }}
                >
                  <div className="d-flex align-items-center mb-4 text-dark">
                    <span className="me-3 fs-5">←</span>
                    <span className="fw-semibold fs-5">Your Story</span>
                  </div>
                  <div className="bg-white rounded-3 shadow-sm h-100 d-flex overflow-hidden">
                    <div
                      className="w-50 h-100"
                      style={{
                        backgroundImage:
                          "url([https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop](https://images.unsplash.com/photo-1517836357463-d25dfeac3438?q=80&w=400&auto=format&fit=crop))",
                        backgroundSize: "cover",
                      }}
                    ></div>
                    <div className="w-50 h-100 p-3 bg-dark text-white d-flex flex-column justify-content-center">
                      <h6
                        className="text-uppercase mb-1"
                        style={{ fontSize: "10px" }}
                      >
                        The Fitness Guru
                      </h6>
                      <h5 className="m-0" style={{ fontSize: "14px" }}>
                        15 Min Full Body
                      </h5>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
