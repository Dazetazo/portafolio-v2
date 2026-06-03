"use client";

import React, { useState } from "react";
import styles from "./ProjectsShowcase.module.css";
import { audioManager } from "@/utils/audio";

interface Project {
  id: string;
  title: string;
  category: "web" | "game";
  role: string;
  tech: string[];
  description: string;
  demoUrl?: string;
  codeUrl?: string;
  svgGraphic: React.ReactNode;
}

export default function ProjectsShowcase() {
  const [filter, setFilter] = useState<"all" | "web" | "game">("all");

  const projects: Project[] = [
    {
      id: "project-1",
      title: "Omni-Dashboard",
      category: "web",
      role: "Lead Architect",
      tech: ["Next.js", "TypeScript", "Recharts", "CSS Modules"],
      description: "A real-time enterprise monitoring dashboard featuring glassmorphic charts, dynamic layout customizers, and low-latency API polling grids.",
      svgGraphic: (
        <svg viewBox="0 0 400 200" className={styles.projectSvg}>
          <rect width="400" height="200" fill="#0c0c1a" />
          <g>
            <line x1="20" y1="40" x2="380" y2="40" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1" />
            <line x1="20" y1="120" x2="380" y2="120" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1" />
            <line x1="120" y1="40" x2="120" y2="180" stroke="rgba(0, 240, 255, 0.2)" strokeWidth="1" />
          </g>
          <rect x="25" y="50" width="80" height="60" rx="4" fill="rgba(0, 240, 255, 0.05)" stroke="var(--neon-cyan)" strokeWidth="1" />
          <circle cx="65" cy="80" r="15" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" />
          <path d="M 50 140 Q 65 125, 80 140 T 110 140" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" />
          <rect x="135" y="50" width="235" height="60" rx="4" fill="rgba(255, 0, 85, 0.05)" stroke="var(--neon-magenta)" strokeWidth="1" />
          <path d="M 145 95 L 185 65 L 225 85 L 265 55 L 305 75 L 345 60" fill="none" stroke="var(--neon-magenta)" strokeWidth="2" />
          <circle cx="185" cy="65" r="3" fill="var(--neon-magenta)" />
          <circle cx="265" cy="55" r="3" fill="var(--neon-magenta)" />
          <circle cx="345" cy="60" r="3" fill="var(--neon-magenta)" />
          <rect x="135" y="125" width="235" height="50" rx="4" fill="rgba(255, 183, 0, 0.05)" stroke="var(--neon-amber)" strokeWidth="1" />
          <line x1="145" y1="140" x2="350" y2="140" stroke="var(--neon-amber)" strokeWidth="2" strokeDasharray="5, 3" />
          <line x1="145" y1="160" x2="300" y2="160" stroke="var(--neon-amber)" strokeWidth="2" strokeDasharray="30, 2" />
        </svg>
      )
    },
    {
      id: "project-2",
      title: "Solar Storm 3D",
      category: "game",
      role: "Solo Creator",
      tech: ["WebGL", "Three.js", "GLSL Shaders", "Physics API"],
      description: "An arcade-style 3D flight-simulation game built inside the browser, featuring procedural star-fields, particle shield exhausts, and asteroid collision logic.",
      svgGraphic: (
        <svg viewBox="0 0 400 200" className={styles.projectSvg}>
          <rect width="400" height="200" fill="#0c0c1a" />
          <circle cx="200" cy="100" r="40" fill="none" stroke="rgba(255, 183, 0, 0.2)" strokeWidth="1" />
          <circle cx="200" cy="100" r="70" fill="none" stroke="rgba(255, 183, 0, 0.1)" strokeWidth="1" />
          <circle cx="300" cy="60" r="8" fill="var(--neon-magenta)" />
          <circle cx="100" cy="130" r="14" fill="none" stroke="var(--neon-cyan)" strokeWidth="1" />
          <path d="M 180 120 L 200 80 L 220 120 L 200 110 Z" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" />
          <line x1="200" y1="110" x2="200" y2="135" stroke="var(--neon-magenta)" strokeWidth="2" />
          <line x1="195" y1="110" x2="190" y2="130" stroke="var(--neon-amber)" strokeWidth="1.5" />
          <line x1="205" y1="110" x2="210" y2="130" stroke="var(--neon-amber)" strokeWidth="1.5" />
          <circle cx="80" cy="50" r="1" fill="#fff" />
          <circle cx="320" cy="150" r="1.5" fill="#fff" />
          <circle cx="50" cy="120" r="2" fill="#fff" />
          <circle cx="350" cy="90" r="1" fill="#fff" />
        </svg>
      )
    },
    {
      id: "project-3",
      title: "Chrono-Quest",
      category: "game",
      role: "Gameplay Lead",
      tech: ["Unity 2D", "C# Scripting", "Astar Pathfinding", "JSON Database"],
      description: "An action RPG game showcasing custom finite state machines for enemies, procedural tilemaps, inventory managers, and dynamic lighting presets.",
      svgGraphic: (
        <svg viewBox="0 0 400 200" className={styles.projectSvg}>
          <rect width="400" height="200" fill="#0c0c1a" />
          <rect x="20" y="20" width="360" height="160" fill="none" stroke="rgba(255, 255, 255, 0.05)" strokeWidth="1" />
          <rect x="50" y="60" width="30" height="30" fill="none" stroke="var(--neon-cyan)" strokeWidth="2" />
          <path d="M 65 50 L 65 70" stroke="var(--neon-cyan)" strokeWidth="2" />
          <path d="M 50 75 L 70 75" stroke="var(--neon-cyan)" strokeWidth="2" />
          <circle cx="280" cy="80" r="12" fill="none" stroke="var(--neon-magenta)" strokeWidth="2" />
          <line x1="280" y1="80" x2="265" y2="95" stroke="var(--neon-magenta)" strokeWidth="2" />
          <rect x="180" y="100" width="40" height="40" fill="rgba(255, 183, 0, 0.1)" stroke="var(--neon-amber)" strokeWidth="1" />
          <path d="M 190 120 L 210 120" stroke="var(--neon-amber)" strokeWidth="2" />
          <path d="M 200 110 L 200 130" stroke="var(--neon-amber)" strokeWidth="2" />
        </svg>
      )
    },
    {
      id: "project-4",
      title: "Nexus Collaborative",
      category: "web",
      role: "Solo Creator",
      tech: ["React", "TypeScript", "WebSocket Client", "Express"],
      description: "A collaborative virtual environment featuring pixel canvas sync overlays, concurrent user indicators, and markdown terminal command sheets.",
      svgGraphic: (
        <svg viewBox="0 0 400 200" className={styles.projectSvg}>
          <rect width="400" height="200" fill="#0c0c1a" />
          <circle cx="80" cy="100" r="30" fill="none" stroke="var(--neon-cyan)" strokeWidth="1.5" />
          <circle cx="320" cy="100" r="30" fill="none" stroke="var(--neon-cyan)" strokeWidth="1.5" />
          <circle cx="200" cy="100" r="40" fill="none" stroke="var(--neon-magenta)" strokeWidth="2" strokeDasharray="5, 3" />
          <line x1="110" y1="100" x2="160" y2="100" stroke="var(--neon-cyan)" strokeWidth="1" />
          <line x1="240" y1="100" x2="290" y2="100" stroke="var(--neon-cyan)" strokeWidth="1" />
          <circle cx="80" cy="100" r="4" fill="var(--neon-cyan)" />
          <circle cx="320" cy="100" r="4" fill="var(--neon-cyan)" />
          <circle cx="200" cy="100" r="6" fill="var(--neon-magenta)" />
          <path d="M 170 130 C 180 150, 220 150, 230 130" fill="none" stroke="var(--neon-amber)" strokeWidth="1.5" />
        </svg>
      )
    }
  ];

  const filteredProjects = projects.filter((p) => {
    if (filter === "all") return true;
    return p.category === filter;
  });

  const handleFilterChange = (newFilter: "all" | "web" | "game") => {
    audioManager.playClick();
    setFilter(newFilter);
  };

  const handleMouseEnter = () => {
    audioManager.playHover();
  };

  return (
    <section id="projects" className={styles.projectsSection}>
      <h2 className={`glitch-text ${styles.sectionTitle}`}>Sector Showcase</h2>
      <p className={styles.sectionSubtitle}>Selected Projects & Deployments</p>

      {/* Filter Buttons */}
      <div className={styles.filterContainer}>
        <button
          onClick={() => handleFilterChange("all")}
          className={`${styles.filterBtn} ${filter === "all" ? styles.filterActive : ""}`}
          onMouseEnter={handleMouseEnter}
        >
          📂 All Items
        </button>
        <button
          onClick={() => handleFilterChange("web")}
          className={`${styles.filterBtn} ${filter === "web" ? styles.filterActiveWeb : ""}`}
          onMouseEnter={handleMouseEnter}
        >
          ⌨️ Web Apps
        </button>
        <button
          onClick={() => handleFilterChange("game")}
          className={`${styles.filterBtn} ${filter === "game" ? styles.filterActiveGame : ""}`}
          onMouseEnter={handleMouseEnter}
        >
          🎮 Indie Games
        </button>
      </div>

      {/* Projects Grid */}
      <div className={styles.projectsGrid}>
        {filteredProjects.map((project) => (
          <div
            key={project.id}
            className={`${styles.projectCard} ${project.category === "game" ? styles.gameCardBorder : styles.webCardBorder}`}
            onMouseEnter={handleMouseEnter}
          >
            <div className={styles.graphicWrapper}>
              {project.svgGraphic}
              <div className={styles.categoryBadge} style={{
                backgroundColor: project.category === "game" ? "var(--neon-magenta)" : "var(--neon-cyan)"
              }}>
                {project.category.toUpperCase()}
              </div>
            </div>

            <div className={styles.projectInfo}>
              <div className={styles.headerRow}>
                <h3 className={styles.projectTitle}>{project.title}</h3>
                <span className={styles.roleText}>{project.role}</span>
              </div>

              <div className={styles.techWrapper}>
                {project.tech.map((tag, idx) => (
                  <span key={idx} className={styles.techTag}>
                    {tag}
                  </span>
                ))}
              </div>

              <p className={styles.projectDesc}>{project.description}</p>

              <div className={styles.buttonRow}>
                <a
                  href="#contact"
                  className={`${styles.cardBtn} ${project.category === "game" ? styles.gameCardBtn : styles.webCardBtn}`}
                  onClick={() => audioManager.playClick()}
                >
                  Inspect Tech
                </a>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noreferrer"
                  className={styles.secondaryBtn}
                  onClick={() => audioManager.playClick()}
                >
                  Source Code
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
