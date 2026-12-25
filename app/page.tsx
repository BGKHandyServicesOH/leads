import Link from "next/link";
import {
  FaArrowRight,
  FaEnvelope,
  FaHammer,
  FaPhone,
  FaTools,
  FaWrench,
} from "react-icons/fa";

const services = [
  {
    title: "Roofing",
    description:
      "Talk through roof repairs and replacement work for your home or property.",
    icon: FaHammer,
  },
  {
    title: "Handyman services",
    description:
      "Get help with the repairs and updates that keep your home working well.",
    icon: FaWrench,
  },
  {
    title: "Property maintenance",
    description:
      "Discuss ongoing repair and upkeep needs for residential properties.",
    icon: FaTools,
  },
];

export default function HomePage() {
  return (
    <>
      <header className="site-header">
        <div className="container header-inner">
          <Link className="brand" href="/" aria-label="BGK Handy Services home">
            <span className="brand-mark">BGK</span>
            <span className="brand-name">Handy Services</span>
          </Link>

          <nav className="main-nav" aria-label="Main navigation">
            <Link href="#services">Services</Link>
            <Link href="#about">About</Link>
            <Link href="#contact">Contact</Link>
          </nav>

          <a className="button button-small" href="tel:+15672848733">
            <FaPhone aria-hidden="true" />
            <span>Call (567) 284-8733</span>
          </a>
        </div>
      </header>

      <main>
        <section className="hero">
          <div className="container hero-layout">
            <div className="hero-copy">
              <p className="eyebrow">Serving Lima, Ohio and nearby communities</p>
              <h1>Home repairs, with a clear next step.</h1>
              <p className="hero-description">
                From roofing and handyman work to property maintenance, BGK
                Handy Services can help you plan the work your home needs.
              </p>
              <div className="hero-actions">
                <a className="button" href="tel:+15672848733">
                  <FaPhone aria-hidden="true" />
                  Call to discuss your project
                </a>
                <Link className="text-link" href="#services">
                  Explore services <FaArrowRight aria-hidden="true" />
                </Link>
              </div>
              <p className="hero-note">
                Not sure where to start? Call and tell us what needs attention.
              </p>
            </div>

            <div className="hero-card" aria-label="Our services">
              <div className="hero-card-top">
                <span className="hero-card-icon">
                  <FaTools aria-hidden="true" />
                </span>
                <span className="hero-card-label">BGK Handy Services</span>
              </div>
              <div className="hero-card-rule" />
              <p className="hero-card-title">A practical partner for</p>
              <ul className="hero-service-list">
                <li>Roofing repairs</li>
                <li>Home projects</li>
                <li>Property upkeep</li>
              </ul>
              <a href="tel:+15672848733" className="hero-card-link">
                Start a conversation <FaArrowRight aria-hidden="true" />
              </a>
              <span className="hero-decoration" aria-hidden="true" />
            </div>
          </div>
        </section>

        <section
          className="trust-strip"
          aria-label="Business credentials and service overview"
        >
          <div className="container trust-strip-inner">
            <p>BBB accredited since 2023</p>
            <span aria-hidden="true" />
            <p>Roofing</p>
            <span aria-hidden="true" />
            <p>Handyman services</p>
            <span aria-hidden="true" />
            <p>Property maintenance</p>
            <span aria-hidden="true" />
            <p>Lima, Ohio</p>
          </div>
        </section>

        <section className="section services-section" id="services">
          <div className="container">
            <div className="section-heading">
              <p className="eyebrow">How we can help</p>
              <h2>Reliable help for the work around your home.</h2>
              <p>
                Every project starts with a conversation about what you need
                and what the next step should be.
              </p>
            </div>
            <div className="service-grid">
              {services.map(({ title, description, icon: Icon }) => (
                <article className="service-card" key={title}>
                  <span className="service-icon">
                    <Icon aria-hidden="true" />
                  </span>
                  <h3>{title}</h3>
                  <p>{description}</p>
                  <a href="tel:+15672848733" aria-label={`Call about ${title}`}>
                    Talk about this service{" "}
                    <FaArrowRight aria-hidden="true" />
                  </a>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="about-section" id="about">
          <div className="container about-layout">
            <div>
              <p className="eyebrow">Local service</p>
              <h2>Serving Lima and surrounding communities.</h2>
            </div>
            <div className="about-copy">
              <p>
                BGK Handy Services works with homeowners and property
                managers on roofing, repairs, and maintenance. Share what
                you’re looking to get done, and we’ll help you discuss the
                right next step.
              </p>
              <a className="text-link" href="tel:+15672848733">
                Call (567) 284-8733 <FaArrowRight aria-hidden="true" />
              </a>
            </div>
          </div>
        </section>

        <section className="contact-section" id="contact">
          <div className="container contact-panel">
            <div>
              <p className="eyebrow">Ready to get started?</p>
              <h2>Tell us what needs attention.</h2>
              <p>
                Call BGK Handy Services or send an email to start a
                conversation about your project.
              </p>
            </div>
            <div className="contact-actions">
              <a className="button button-light" href="tel:+15672848733">
                <FaPhone aria-hidden="true" />
                (567) 284-8733
              </a>
              <a
                className="contact-email"
                href="mailto:info@bgkhandyservices.com"
              >
                <FaEnvelope aria-hidden="true" />
                info@bgkhandyservices.com
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
