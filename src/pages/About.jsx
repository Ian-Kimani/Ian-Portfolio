import React from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SEO from "../components/SEO";

export default function About() {
  return (
    <>
      <SEO
        title="About - Ian Kimani | Software Engineer"
        description="Learn about Ian Kimani, a Mathematics and Computer Science student at the University of Nairobi building practical software and exploring the wider role of technology."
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
              <h1 className="about-intro__title">A little about me</h1>
              <p>I'm Ian, a Mathematics and Computer Science student at the University of Nairobi, based in Nairobi, Kenya.</p>
              <p>
                I got into software development because I wanted to understand how technology works and, more importantly, learn how to build things with it. Since 2025, I've been learning by doing: taking ideas, working through the difficult parts, and turning them into applications people can actually use.
              </p>
              <p>
                That journey has led me to build projects such as Miliqo, a property management platform that became my first paid software delivery, and KahawaManager, a system that brings together factory desktop software and a cloud platform. Each project has taught me something different about understanding a problem, making technical decisions, and seeing a piece of software through.
              </p>
              <p>
                I'm drawn to the parts of engineering that require careful thought: how a system is structured, how its data fits together, how its different parts communicate, and how to make it easier to maintain as it grows. I enjoy learning new tools, but I care more about understanding when and why to use them.
              </p>
              <p>
                Outside the code, I'm curious about the wider role technology plays in society. Conversations around AI, the digital economy, blockchain and internet governance have broadened the questions I ask about the things we build and who they serve.
              </p>
            </div>
            <img
              className="about-intro__photo"
              src="/images/profile.png"
              alt="Ian Kimani"
              loading="eager"
            />
          </div>

          {/* Values Section */}
          <div className="about-section">
            <h2 className="about-section__title">What matters to me</h2>
            <div className="values-grid">
              <div className="value-item">
                <p className="value-item__title">Understand the problem first</p>
                <p className="value-item__desc">
                  I want to know who a piece of software is for and what it needs to make easier before deciding how to build it.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Keep learning by building</p>
                <p className="value-item__desc">
                  Reading and studying matter, but working through real problems is where many ideas become clear to me.
                </p>
              </div>
              <div className="value-item">
                <p className="value-item__title">Build with care</p>
                <p className="value-item__desc">
                  I value clear thinking, sound foundations and software that can be understood, maintained and improved.
                </p>
              </div>
            </div>
          </div>

          {/* Now Section */}
          <div className="about-section">
            <h2 className="about-section__title">What I'm focused on now</h2>
            <ul className="now-list">
              <li>
                Completing my Mathematics and Computer Science degree at the University of Nairobi.
              </li>
              <li>
                Improving my backend and full-stack engineering skills by building and refining real applications.
              </li>
              <li>
                Exploring practical uses of AI and learning more about the digital economy and internet governance.
              </li>
            </ul>
          </div>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
