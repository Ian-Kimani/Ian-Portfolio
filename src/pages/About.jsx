import React from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SEO from "../components/SEO";

export default function About() {
  return (
    <>
      <SEO
        title="About - Ian Kimani | Software Engineer"
        description="Learn more about Ian Kimani, a software engineer in Nairobi, Kenya, building resilient offline-first systems, distributed sync architectures, and backend services."
        url="https://iankimani.me/about"
      />
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="site-shell">
        <SiteHeader />
        <main id="content" className="site-main">
          {/* About Intro */}
          <div className="about-intro">
            <div>
              <h1 className="about-intro__title">About</h1>
              <p>Software Engineer. Based in Nairobi, Kenya.</p>
              <p>
                I'm a software engineer passionate about backend architecture,
                system design, and building practical software that solves meaningful
                problems. I believe technology should solve practical operational
                hurdles rather than add friction.
              </p>
            </div>
            <img
              className="about-intro__photo"
              src="/images/profile.png"
              alt="Ian Kimani"
              loading="eager"
            />
          </div>

          {/* Experience Section */}
          <div className="about-section">
            <h2 className="about-section__title">Experience</h2>
            <div className="value-item">
              <p className="value-item__title">Independent Software Developer</p>
              <p className="value-item__desc">2025 – Present</p>
              <p>
                I've been building software independently, taking ideas from the
                problem stage through development and delivery. Most of my work has
                focused on tools that help people manage day-to-day operations.
              </p>
              <ul className="now-list">
                <li>
                  Built and delivered Miliqo, a property management application,
                  as my first paid software project.
                </li>
                <li>
                  Designed and developed KahawaManager, a coffee factory
                  management system with a desktop application for weighing
                  stations and a cloud platform for managing records.
                </li>
              </ul>
            </div>
          </div>

          {/* Skills Section */}
          <div className="about-section">
            <h2 className="about-section__title">What I work with</h2>
            <div className="values-grid">
              <div className="value-item">
                <p className="value-item__title">Backend development</p>
                <p className="value-item__desc">
                  Node.js, Express, Python, REST APIs and building the logic behind applications.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Frontend development</p>
                <p className="value-item__desc">
                  JavaScript, React and Vite for building clear, practical web interfaces.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Databases</p>
                <p className="value-item__desc">
                  PostgreSQL, Prisma and relational data modelling.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Integrations &amp; connected systems</p>
                <p className="value-item__desc">
                  Socket.io, Gemini, M-Pesa and SMS integrations, plus serial communication with weighing scales and receipt printers.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Desktop development</p>
                <p className="value-item__desc">
                  Python, CustomTkinter and building applications that work with local data and connected devices.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Tools &amp; deployment</p>
                <p className="value-item__desc">
                  Git, GitHub, Render, Vercel and Neon.
                </p>
              </div>
            </div>
          </div>

          {/* Values Section */}
          <div className="about-section">
            <h2 className="about-section__title">Values &amp; Engineering Philosophy</h2>
            <div className="values-grid">
              <div className="value-item">
                <p className="value-item__title">Reliable Systems</p>
                <p className="value-item__desc">
                  I prefer building software that is stable, maintainable, and works consistently.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Clear Thinking</p>
                <p className="value-item__desc">
                  Good design and clean code make everything easier to understand and improve over time.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Practical solutions</p>
                <p className="value-item__desc">
                  I focus on solving real problems rather than chasing technology for its own sake.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Learning with AI</p>
                <p className="value-item__desc">
                  I’m actively exploring how AI can improve the tools and systems I build.
                </p>
              </div>
            </div>
          </div>

          {/* Focus Areas Section */}
          <div className="about-section">
            <h2 className="about-section__title">Focus areas</h2>
            <div className="values-grid">
              <div className="value-item">
                <p className="value-item__title">Backend systems  &amp; APIs</p>
                <p className="value-item__desc">
                  Designing reliable APIs, clean data models, and solid backend logic.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Full-stack development</p>
                <p className="value-item__desc">
                  Building complete applications from the database to the user interface.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Clean architecture &amp; data modeling </p>
                <p className="value-item__desc">
                  Creating maintainable systems with clear structure and well-designed databases.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Exploring AI applications in software</p>
                <p className="value-item__desc">
                  Exploring how artificial intelligence can be integrated into software solutions to enhance functionality and user experience.
                </p>
              </div>
            </div>
          </div>

          {/* Now Section */}
          <div className="about-section">
            <h2 className="about-section__title">Now</h2>
            <ul className="now-list">
              <li>
                Learning and experimenting with AI tools and frameworks to enhance software development and problem-solving capabilities.
              </li>
              <li>
                Building and improving full-stack applications.
              </li>
              <li>
                Exploring better ways to design clean and maintainable systems.
              </li>
            </ul>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
