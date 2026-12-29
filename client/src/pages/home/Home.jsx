import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import Background from "../../components/common/Background";
import "@/assets/css/pages/Home.css";
import { CONTACT_EMAIL, ROUTES } from "@/utilities/constants";
import useAuth from "../../hooks/useAuth";

const GMAIL_COMPOSE_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(CONTACT_EMAIL)}&su=${encodeURIComponent("eListam inquiry")}`;

function Home() {
  const [showScrollToTop, setShowScrollToTop] = useState(false);
  const { isAuthenticated } = useAuth();

  useEffect(() => {
    const elements = document.querySelectorAll(".reveal-on-scroll");

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    // Display everything immediately when reduced motion is preferred.
    if (prefersReducedMotion || !("IntersectionObserver" in window)) {
      elements.forEach((element) => {
        element.classList.add("is-visible");
      });

      return;
    }

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");

            // Animate each element only once.
            observerInstance.unobserve(entry.target);
          }
        });
      },
      {
        root: null,
        threshold: 0.05,
        rootMargin: "0px 0px -20px 0px",
      },
    );

    elements.forEach((element) => {
      observer.observe(element);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const updateScrollControl = () => {
      setShowScrollToTop(window.scrollY > 160);
    };

    updateScrollControl();
    window.addEventListener("scroll", updateScrollControl, { passive: true });

    return () => {
      window.removeEventListener("scroll", updateScrollControl);
    };
  }, []);

  function scrollToContact(event) {
    event.preventDefault();
    document.getElementById("contact")?.scrollIntoView();
  }

  return (
    <>
      {/* Hero Section */}
      <Background>
        <div
          className="container py-5 home-container"
          style={{ opacity: "92%", minHeight: "90vh" }}
        >
          <div className="row justify-content-center align-items-center mb-5">
            <div className="col-12">
              <div className="card border-0 shadow-lg text-white overflow-hidden hero-card">
                <div className="card-body text-center p-4 p-md-5 hero-content d-flex flex-column align-items-center justify-content-center">
                  <span className="rounded-pill px-3 py-2 hero-badge d-inline-block mb-3">
                    eListam - SMART POINT OF SALE SYSTEM
                  </span>

                  <h1 className="display-5 fw-bold mb-3 hero-title">
                    <span>Manage Products.</span>{" "}
                    <span className="hero-green">Track Profits.</span>{" "}
                    <span className="text-warning">Grow Smarter.</span>
                  </h1>

                  <p className="text-white-50 fs-5 mb-0 mx-auto hero-description">
                    Inventory management, product listing, and sales tracking —
                    all in one simple place.
                  </p>

                  <div className="hero-divider mx-auto mt-4" />

                  {/* Hero Action Buttons */}
                  <div className="hero-actions d-flex flex-column flex-sm-row justify-content-center align-items-stretch align-items-sm-center mt-4">
                    <a
                      href="#contact"
                      onClick={scrollToContact}
                      className="btn hero-btn hero-btn-primary"
                    >
                      <i className="bi bi-rocket-takeoff" aria-hidden="true" />
                      <span>Get Started</span>
                      <i
                        className="bi bi-arrow-right hero-btn-arrow"
                        aria-hidden="true"
                      />
                    </a>

                    {isAuthenticated ? (
                      <Link
                        to={ROUTES.DASHBOARD}
                        className="btn hero-btn hero-btn-secondary"
                      >
                        <i className="bi bi-grid-1x2-fill" aria-hidden="true" />
                        <span>Dashboard</span>
                      </Link>
                    ) : (
                      <Link
                        to={ROUTES.LOGIN}
                        className="btn hero-btn hero-btn-secondary"
                      >
                        <i
                          className="bi bi-box-arrow-in-right"
                          aria-hidden="true"
                        />
                        <span>Login</span>
                      </Link>
                    )}

                    {/* <a
                      href="/register"
                      className="btn hero-btn hero-btn-outline"
                    >
                      <i className="bi bi-person-plus" aria-hidden="true" />
                      <span>Register</span>
                    </a> */}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Background>

      {/* How eListam Works Section */}
      <section className="tech-section py-5" id="how-elistam-works">
        <div className="container py-4">
          {/* Section Heading */}
          <div className="text-center mb-5 reveal-on-scroll">
            <span className="section-eyebrow">
              BUILT FOR SCALABILITY AND RELIABILITY
            </span>

            <h2 className="display-6 fw-bold mb-3 section-title">
              How eListam Works
            </h2>

            <p className="text-secondary mx-auto section-description">
              From managing inventory to tracking sales, eListam gives you the
              tools to understand your business and make smarter decisions.
            </p>
          </div>

          {/* Feature Cards */}
          <div className="row g-4 features-section mb-5">
            {/* Step 01 */}
            <div className="col-12 col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4 feature-card reveal-on-scroll stagger-1">
                <div className="feature-icon icon-green mb-3">
                  <i className="bi bi-box-seam" aria-hidden="true" />
                </div>

                <span className="text-success fw-bold mb-2">STEP 01</span>

                <h4 className="fw-bold">Manage Inventory</h4>

                <p className="text-secondary mb-0">
                  Organize products, update stock levels, and keep your
                  inventory information accurate.
                </p>
              </div>
            </div>

            {/* Step 02 */}
            <div className="col-12 col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4 feature-card reveal-on-scroll stagger-2">
                <div className="feature-icon icon-blue mb-3">
                  <i className="bi bi-receipt" aria-hidden="true" />
                </div>

                <span className="text-primary fw-bold mb-2">STEP 02</span>

                <h4 className="fw-bold">Track Sales</h4>

                <p className="text-secondary mb-0">
                  Review sales activity and transaction records to understand
                  your business performance.
                </p>
              </div>
            </div>

            {/* Step 03 */}
            <div className="col-12 col-md-4">
              <div className="card h-100 border-0 shadow-sm p-4 feature-card reveal-on-scroll stagger-3">
                <div className="feature-icon icon-amber mb-3">
                  <i className="bi bi-graph-up-arrow" aria-hidden="true" />
                </div>

                <span className="fw-bold mb-2 text-amber">STEP 03</span>

                <h4 className="fw-bold">Grow Your Business</h4>

                <p className="text-secondary mb-0">
                  Use your sales and profit information to make informed
                  decisions and plan for growth.
                </p>
              </div>
            </div>
          </div>

          {/* Technology Stack */}
          <div className="tech-stack-wrapper bg-black text-center text-white mt-5 p-4 p-md-5 shadow-lg reveal-on-scroll">
            <span className="tech-stack-label">
              POWERED BY MODERN TECHNOLOGY
            </span>

            <h2 className="fw-bold mb-3">Enterprise-Inspired Solution.</h2>

            <p className="text-white-50 mb-5 mx-auto tech-intro">
              Modern technologies working together to power a reliable,
              efficient, and data-driven point-of-sale experience.
            </p>

            <div className="row justify-content-center g-4">
              {/* React */}
              <div className="col-12 col-sm-6 col-md-4">
                <div className="h-100 p-4 tech-card reveal-on-scroll stagger-1">
                  <div className="tech-logo-wrapper mb-3">
                    <i
                      className="bi bi-filetype-jsx tech-logo"
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h4 className="fw-bold mb-2">React.js</h4>

                  <p className="text-white-50 mb-0">
                    Component-based frontend library for building fast,
                    interactive, and reusable user interfaces.
                  </p>
                </div>
              </div>

              {/* .NET Core */}
              <div className="col-12 col-sm-6 col-md-4">
                <div className="h-100 p-4 tech-card reveal-on-scroll stagger-2">
                  <div className="tech-logo-wrapper mb-3">
                    <i
                      className="bi bi-filetype-cs tech-logo"
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h4 className="fw-bold mb-2">.NET Core</h4>

                  <p className="text-white-50 mb-0">
                    High-performance, secure, and scalable backend framework for
                    building RESTful APIs.
                  </p>
                </div>
              </div>

              {/* SQL Server */}
              <div className="col-12 col-sm-6 col-md-4">
                <div className="h-100 p-4 tech-card reveal-on-scroll stagger-3">
                  <div className="tech-logo-wrapper mb-3">
                    <i
                      className="bi bi-database tech-logo"
                      aria-hidden="true"
                    ></i>
                  </div>

                  <h4 className="fw-bold mb-2">Microsoft SQL Server</h4>

                  <p className="text-white-50 mb-0">
                    Reliable relational database with strong data integrity,
                    advanced querying, and enterprise-grade security.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="contact-section pb-5" id="contact">
        <div className="container pb-4">
          <div className="contact-panel text-center p-4 p-md-5 reveal-on-scroll">
            <span className="section-eyebrow">GET IN TOUCH</span>
            <h2 className="display-6 fw-bold mb-3">Contact the eListam Team</h2>
            <p className="contact-description mx-auto mb-4">
              Have a question, suggestion, or interested in the project? Reach
              out by sending us an email.
            </p>
            <a
              href={GMAIL_COMPOSE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="btn contact-button"
            >
              <svg
                className="gmail-logo"
                viewBox="52 42 88 66"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  fill="#4285f4"
                  d="M58 108h14V74L52 59v43c0 3.32 2.69 6 6 6"
                />
                <path
                  fill="#34a853"
                  d="M120 108h14c3.32 0 6-2.69 6-6V59l-20 15"
                />
                <path
                  fill="#fbbc04"
                  d="M120 48v26l20-15v-8c0-7.42-8.47-11.65-14.4-7.2"
                />
                <path fill="#ea4335" d="M72 74V48l24 18 24-18v26L96 92" />
                <path
                  fill="#c5221f"
                  d="M52 51v8l20 15V48l-5.6-4.2c-5.94-4.45-14.4-.22-14.4 7.2"
                />
              </svg>
              <span className="m-1">Send us an Email</span>
            </a>
            <p className="contact-address mt-3 mb-0">{CONTACT_EMAIL}</p>
          </div>
        </div>
      </section>

      {showScrollToTop && (
        <button
          type="button"
          className="scroll-to-top"
          aria-label="Scroll to top"
          title="Scroll to top"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
        >
          <i className="bi bi-arrow-up" aria-hidden="true" />
        </button>
      )}
    </>
  );
}

export default Home;
