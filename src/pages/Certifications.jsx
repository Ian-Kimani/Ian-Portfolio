import React from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SEO from "../components/SEO";

const certifications = [
  {
    name: "Certificate for Exercise of Mapping County Revenue Streams",
    issuer: "Murang'a County Government",
    detail: "Participation in a county revenue-stream mapping exercise."
  },
  {
    name: "NASA Open Science Essentials",
    issuer: "NASA",
    detail: "December 2026"
  },
  {
    name: "Introduction to Artificial Intelligence",
    issuer: "IBM"
  },
  {
    name: "AI Fundamentals",
    issuer: "PLP Academy"
  }
];

export default function Certifications() {
  return (
    <>
      <SEO
        title="Certifications - Ian Kimani | Software Engineer"
        description="Certificates and learning credentials held by Ian Kimani, a software engineer based in Nairobi, Kenya."
        url="https://iankimani.me/certifications"
      />
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="site-shell">
        <SiteHeader />
        <main id="content" className="site-main">
          <header className="page-header">
            <h1 className="page-header__title">Certifications</h1>
            <p className="page-header__desc">
              Certificates from learning, training and practical work.
            </p>
          </header>
          <section className="values-grid" aria-label="Certificates">
            {certifications.map((certificate) => (
              <article className="value-item" key={certificate.name}>
                <h2 className="value-item__title">{certificate.name}</h2>
                <p className="value-item__desc">{certificate.issuer}</p>
                {certificate.detail && <p>{certificate.detail}</p>}
              </article>
            ))}
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
