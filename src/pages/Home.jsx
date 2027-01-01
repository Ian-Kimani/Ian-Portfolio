import React from "react";
import { Link } from "react-router-dom";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import ProjectCard from "../components/ProjectCard";
import SEO from "../components/SEO";
import projects from "../data/projects";

export default function Home() {
  const featuredProjects = projects.filter((project) => project.featured);

  return (
    <>
      <SEO
        title="Ian Kimani | Software Engineer in Nairobi"
        description="Ian Kimani is a software engineer in Nairobi, Kenya, building practical web applications, backend systems and software that connects with the real world."
        url="https://iankimani.me/"
      />
      <a className="skip-link" href="#content">
        Skip to content
      </a>
      <div className="site-shell">
        <SiteHeader />
        <main id="content" className="site-main">
          {/* Intro Section */}
          <section className="intro">
            <div className="intro__text">
              <h1 className="intro__greeting">Hi, I'm Ian</h1>
              <p className="intro__role">
                Software engineer · Backend & full-stack development
              </p>
              <div className="intro__bio">
                <p>
                  Welcome to my corner of the internet. I'm a software engineer based in Nairobi, Kenya, building software for problems people and businesses deal with every day. My work spans web applications, backend APIs, connected systems and AI-powered products.
                </p>
                <p>
                  I enjoy understanding a problem, working out how the pieces should fit together, and building something useful from it. I'm especially interested in backend and full-stack engineering, thoughtful system design, and using new tools, including AI, when they genuinely improve the product. I'm open to software engineering opportunities where I can keep learning and contribute to real products.
                </p>
              </div>
              <div className="intro-actions">
                <Link className="view-all" to="/work">
                  Explore my work
                </Link>
                <Link className="view-all" to="/contact">
                  Get in touch
                </Link>
              </div>
              <div className="socials">
                <a
                  href="https://github.com/Ian-Kimani"
                  target="_blank"
                  rel="noreferrer"
                >
                  GitHub
                </a>
                <a
                  href="https://www.linkedin.com/in/iankimani"
                  target="_blank"
                  rel="noreferrer"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com/iankimani"
                  target="_blank"
                  rel="noreferrer"
                >
                  X
                </a>
                <a href="mailto:kimaniian273@gmail.com">
                  Email
                </a>
              </div>
            </div>
            <img
              className="intro__photo"
              src="/images/IMG_20261016_091506_671.jpg"
              alt="Ian Kimani"
              loading="eager"
            />
          </section>

          <hr className="separator" />

          {/* Selected Work Section */}
          <section>
            <h2 className="section-title">Selected Work</h2>
            <div className="project-grid">
              {featuredProjects.map((project) => (
                <ProjectCard key={project.slug} project={project} />
              ))}
            </div>
            <Link className="view-all" to="/work">
              All projects
            </Link>
          </section>

          <hr className="separator" />

          {/* Principles Section */}
          <section>
            <h2 className="section-title">Core Principles</h2>
            <div className="values-grid">
              <div className="value-item">
                <p className="value-item__title">Reliable systems</p>
                <p className="value-item__desc">
                  I care about building software that is stable, maintainable, and works consistently in real environments.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Clear architecture</p>
                <p className="value-item__desc">
                  Good data models, clean APIs, and thoughtful design make systems easier to understand and extend.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Practical problem solving</p>
                <p className="value-item__desc">
                  I focus on solving actual problems rather than chasing technology for its own sake.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Useful AI</p>
                <p className="value-item__desc">
                  I’m interested in AI when it makes a product more helpful, understandable, or resilient, not just because it is fashionable.
                </p>
              </div>
            </div>
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
