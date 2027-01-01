import React from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SEO from "../components/SEO";

export default function Experience() {
  return (
    <>
      <SEO
        title="Experience - Ian Kimani | Software Engineer"
        description="Independent software development, project delivery and participation in technology and internet governance events."
        url="https://iankimani.me/experience"
      />
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="site-shell">
        <SiteHeader />
        <main id="content" className="site-main">
          <header className="page-header">
            <h1 className="page-header__title">Experience</h1>
            <p className="page-header__desc">
              A record of the software I've built and the technology communities and conversations I've taken part in.
            </p>
          </header>

          <section className="about-section">
            <h2 className="about-section__title">Software development</h2>
            <div className="value-item">
              <h3 className="value-item__title">Independent Software Developer</h3>
              <p className="value-item__desc">2025 to present</p>
              <p>
                I've been building software independently, taking ideas from the problem
                stage through development and delivery. Most of my work has focused on
                tools that help people manage day-to-day operations.
              </p>
              <ul className="now-list">
                <li>
                  Built and delivered Miliqo, a property management application, as my
                  first paid software project.
                </li>
                <li>
                  Designed and developed KahawaManager, a coffee factory management
                  system with a desktop application for weighing stations and a cloud
                  platform for managing records.
                </li>
                <li>
                  Built TutaPass, an AI-supported learning product focused on helping
                  learners understand concepts rather than simply check answers.
                </li>
              </ul>
            </div>
          </section>

          <section className="about-section">
            <h2 className="about-section__title">Industry & community engagement</h2>
            <div className="value-item">
              <h3 className="value-item__title">Data Collection Assistant, Murang'a County Government</h3>
              <p className="value-item__desc">Short-term field assignment · Four days</p>
              <p>
                Took part in a county revenue-stream mapping exercise, collecting information
                to support the county government's understanding of its revenue sources.
              </p>
            </div>
            <div className="value-item">
              <h3 className="value-item__title">Africa Blockchain Festival</h3>
              <p className="value-item__desc">October 2026 · Sarit Expo Centre, Nairobi</p>
              <p>
                Attended the festival and joined conversations with people working
                across blockchain and fintech. The experience broadened my interest in
                how blockchain, crypto and stablecoins connect to financial services
                and the wider digital economy.
              </p>
              <p>
                <a href="https://lnkd.in/p/dTHe6gGD" target="_blank" rel="noreferrer">
                  Read my reflection on LinkedIn
                </a>
              </p>
            </div>
            <div className="value-item">
              <h3 className="value-item__title">Internet Governance Forum (IGF) 2026</h3>
              <p className="value-item__desc">December 2026 · Kenyatta International Convention Centre, Nairobi</p>
              <p>
                Took part in discussions around internet governance, digital trust,
                AI governance and the future of the internet. I also participated in
                the Youth Foresight session, working through possible future scenarios
                with other young participants. The experience strengthened my interest
                in digital governance, policy and how decisions about the internet are made.
              </p>
              <p>
                <a href="https://lnkd.in/p/d7wtYyTn" target="_blank" rel="noreferrer">
                  Read my reflection on LinkedIn
                </a>
              </p>
            </div>
            <p>
              I shared reflections from these experiences on LinkedIn as a way to
              document what I was learning and continue the conversations beyond the events.
            </p>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
