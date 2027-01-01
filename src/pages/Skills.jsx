import React from "react";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";
import SEO from "../components/SEO";

const skillGroups = [
  {
    title: "Languages",
    description: "The programming languages I use across the applications I build.",
    items: ["JavaScript", "Python"]
  },
  {
    title: "Backend development",
    description: "Building the logic behind applications, designing APIs and handling the workflows that keep systems running.",
    items: ["Node.js", "Express", "JavaScript", "REST APIs"]
  },
  {
    title: "Frontend development",
    description: "Building web interfaces that make everyday tasks clear and straightforward.",
    items: ["JavaScript", "React", "Vite"]
  },
  {
    title: "Databases",
    description: "Working with relational data, designing connected records and building the data layer for applications.",
    items: ["PostgreSQL", "Prisma", "Relational data modelling"]
  },
  {
    title: "Integrations & connected systems",
    description: "Connecting applications to external services and physical devices.",
    items: ["Socket.io", "Gemini API", "M-Pesa", "SMS", "PySerial", "ESC/POS"]
  },
  {
    title: "Desktop development",
    description: "Building desktop applications that work with local data and connected hardware.",
    items: ["Python", "CustomTkinter", "Local-first workflows"]
  },
  {
    title: "Tools & deployment",
    description: "The tools I use to manage code, host applications and work with cloud databases.",
    items: ["Docker", "Git", "GitHub", "Render", "Vercel", "Neon"]
  }
];

export default function Skills() {
  return (
    <>
      <SEO
        title="Skills - Ian Kimani | Software Engineer"
        description="Technologies and tools Ian Kimani uses to build backend services, full-stack applications, databases and connected systems."
        url="https://iankimani.me/skills"
      />
      <a className="skip-link" href="#content">Skip to content</a>
      <div className="site-shell">
        <SiteHeader />
        <main id="content" className="site-main">
          <header className="page-header">
            <h1 className="page-header__title">Skills</h1>
            <p className="page-header__desc">
              The tools and technologies I use to build software, based on the projects I've worked on.
            </p>
          </header>
          <section className="values-grid" aria-label="Technical skills">
            {skillGroups.map((group) => (
              <div className="value-item" key={group.title}>
                <h2 className="value-item__title">{group.title}</h2>
                <p className="value-item__desc">{group.description}</p>
                <div className="project-card__meta">
                  {group.items.map((item) => <span className="tag" key={item}>{item}</span>)}
                </div>
              </div>
            ))}
          </section>
        </main>
        <SiteFooter />
      </div>
    </>
  );
}
