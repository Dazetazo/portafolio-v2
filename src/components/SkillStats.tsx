"use client";

import React, { useState } from "react";
import styles from "./SkillStats.module.css";
import { audioManager } from "@/utils/audio";

interface StatItem {
  name: string;
  short: string;
  value: number;
  max: number;
  color: string;
  description: string;
}

interface SkillNode {
  name: string;
  level: "Master" | "Expert" | "Proficient" | "Learner";
  desc: string;
  xp: number; // 0 to 100
}

export default function SkillStats() {
  const [activeTab, setActiveTab] = useState<"web" | "game" | "tools">("web");
  const [selectedSkill, setSelectedSkill] = useState<SkillNode | null>(null);

  const stats: StatItem[] = [
    {
      name: "Hit Points (UI/UX Design)",
      short: "HP",
      value: 88,
      max: 100,
      color: "var(--neon-magenta)",
      description: "Crafting beautiful interfaces, animations, responsive grid systems, and glassmorphism styling."
    },
    {
      name: "Mana Points (JavaScript/TypeScript)",
      short: "MP",
      value: 95,
      max: 100,
      color: "var(--neon-cyan)",
      description: "Executing complex client-side applications, async loops, framework logic, and interactive mechanics."
    },
    {
      name: "Strength (Next.js & React)",
      short: "STR",
      value: 92,
      max: 100,
      color: "#00ff66",
      description: "Optimizing server-side rendering, component trees, API routes, routing, and React architectures."
    },
    {
      name: "Dexterity (Unity & C#)",
      short: "DEX",
      value: 85,
      max: 100,
      color: "var(--neon-amber)",
      description: "Architecting game state loops, object pooling, physics engine interfaces, and robust multi-threaded code."
    },
    {
      name: "Intelligence (Algorithms & Backend)",
      short: "INT",
      value: 86,
      max: 100,
      color: "#cc00ff",
      description: "Designing database structures, REST APIs, state managers, clean architectural patterns, and math utilities."
    },
    {
      name: "Luck (WebGL & Math)",
      short: "LUK",
      value: 80,
      max: 100,
      color: "#00ffff",
      description: "Rendering 2D canvas particle controllers, WebGL shaders, Three.js coordinates, and trigonometric animations."
    }
  ];

  const skillCategories = {
    web: [
      { name: "Next.js / React", level: "Master", desc: "Server components, App Router, SSR, performance scaling, and context API.", xp: 95 },
      { name: "CSS Modules / Vanilla CSS", level: "Master", desc: "Flexbox, custom grids, responsive keyframes, complex custom layouts.", xp: 90 },
      { name: "Node.js & Express", level: "Expert", desc: "Scalable backend services, RESTful API endpoints, server-side middleware.", xp: 85 },
      { name: "GraphQL & SQL", level: "Proficient", desc: "Structuring relational models, optimized queries, and real-time connections.", xp: 75 },
      { name: "Firebase Suite", level: "Expert", desc: "Authentication flow, Realtime Firestore, Cloud Hosting, and Security Rules.", xp: 88 }
    ] as SkillNode[],
    game: [
      { name: "Unity Engine", level: "Expert", desc: "2D/3D physics pipelines, animation controllers, UI toolkits, asset optimization.", xp: 88 },
      { name: "C# Scripting", level: "Expert", desc: "Object-oriented structures, design patterns (Singletons, Observers), async loops.", xp: 90 },
      { name: "HTML5 Canvas & 2D API", level: "Master", desc: "Programmatic frame drawing, pixel collision detectors, double buffers.", xp: 95 },
      { name: "Three.js / WebGL", level: "Proficient", desc: "3D scene graphs, lighting presets, raycasting, camera rigs, shader integration.", xp: 78 },
      { name: "ShaderLab", level: "Learner", desc: "Custom vertex/fragment pixel blending, vertex displacement, simple glowing outlines.", xp: 55 }
    ] as SkillNode[],
    tools: [
      { name: "Git & GitHub", level: "Master", desc: "Branching protocols, pull requests, automated GitHub workflows.", xp: 92 },
      { name: "Docker", level: "Proficient", desc: "Containerized environments, docker-compose orchestration for local dev.", xp: 70 },
      { name: "Figma", level: "Expert", desc: "Prototyping mockups, grid wireframes, typography mapping, component vectors.", xp: 82 },
      { name: "Blender", level: "Proficient", desc: "Low-poly modeling, UV texture maps, vertex rigging, FBX export pipelines.", xp: 68 },
      { name: "Webpack / Vite", level: "Expert", desc: "Build configs, environment variables, bundle analyzer optimizations.", xp: 85 }
    ] as SkillNode[]
  };

  const handleTabChange = (tab: "web" | "game" | "tools") => {
    audioManager.playClick();
    setActiveTab(tab);
    setSelectedSkill(null);
  };

  const handleSkillClick = (skill: SkillNode) => {
    audioManager.playClick();
    setSelectedSkill(skill);
  };

  const handleMouseEnter = () => {
    audioManager.playHover();
  };

  return (
    <section id="skills" className={styles.skillsSection}>
      <h2 className={`glitch-text ${styles.sectionTitle}`}>Character Status</h2>
      <p className={styles.sectionSubtitle}>XP & Skill Attribute Tree</p>

      <div className={styles.statusLayout}>
        {/* Left Card: Stats & Attributes */}
        <div className={styles.attributesCard}>
          <div className={styles.characterHeader}>
            <div className={styles.avatarGlow}>
              <div className={styles.avatarInner}>👾</div>
            </div>
            <div className={styles.profileText}>
              <h3 className={styles.charName}>DIEGO / DAZETAZO</h3>
              <p className={styles.charClass}>LVL 25 • WEB & GAME DEV</p>
              <div className={styles.xpBarWrapper}>
                <div className={styles.xpLabel}>XP: 8,450 / 10,000</div>
                <div className={styles.xpBarTrack}>
                  <div className={styles.xpBarFill} style={{ width: "84.5%" }}></div>
                </div>
              </div>
            </div>
          </div>

          <div className={styles.statsDivider}></div>

          <div className={styles.statsGrid}>
            {stats.map((stat, i) => (
              <div
                key={i}
                className={styles.statRow}
                onMouseEnter={handleMouseEnter}
                title={stat.description}
              >
                <div className={styles.statLabel}>
                  <span className={styles.statShort} style={{ color: stat.color }}>
                    {stat.short}
                  </span>
                  <span className={styles.statFullName}>{stat.name}</span>
                </div>
                <div className={styles.statValueWrapper}>
                  <span className={styles.statValue}>
                    {stat.value}/{stat.max}
                  </span>
                  <div className={styles.progressTrack}>
                    <div
                      className={styles.progressFill}
                      style={{
                        width: `${(stat.value / stat.max) * 100}%`,
                        backgroundColor: stat.color,
                        boxShadow: `0 0 8px ${stat.color}`
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Card: Skill Tree Spellbook */}
        <div className={styles.skillsCard}>
          <div className={styles.tabHeader}>
            <button
              onClick={() => handleTabChange("web")}
              className={`${styles.tabBtn} ${activeTab === "web" ? styles.activeTab : ""}`}
              onMouseEnter={handleMouseEnter}
            >
              ⌨️ Web Magic
            </button>
            <button
              onClick={() => handleTabChange("game")}
              className={`${styles.tabBtn} ${activeTab === "game" ? styles.activeTab : ""}`}
              onMouseEnter={handleMouseEnter}
            >
              🎮 Game Spells
            </button>
            <button
              onClick={() => handleTabChange("tools")}
              className={`${styles.tabBtn} ${activeTab === "tools" ? styles.activeTab : ""}`}
              onMouseEnter={handleMouseEnter}
            >
              🛠️ Gear Loadout
            </button>
          </div>

          <div className={styles.spellbookBody}>
            <div className={styles.skillsGrid}>
              {skillCategories[activeTab].map((skill, index) => (
                <div
                  key={index}
                  className={`${styles.skillNode} ${selectedSkill?.name === skill.name ? styles.selectedNode : ""}`}
                  onClick={() => handleSkillClick(skill)}
                  onMouseEnter={handleMouseEnter}
                >
                  <div className={styles.nodeDetails}>
                    <div className={styles.nodeName}>{skill.name}</div>
                    <div className={styles.nodeLvl} style={{
                      color: skill.level === "Master" ? "var(--neon-magenta)" :
                             skill.level === "Expert" ? "var(--neon-cyan)" :
                             skill.level === "Proficient" ? "var(--neon-amber)" : "#94a3b8"
                    }}>{skill.level}</div>
                  </div>
                  <div className={styles.miniXpTrack}>
                    <div className={styles.miniXpFill} style={{ width: `${skill.xp}%` }}></div>
                  </div>
                </div>
              ))}
            </div>

            <div className={styles.descriptionPanel}>
              {selectedSkill ? (
                <div className={styles.descContent}>
                  <h4 className={styles.descTitle}>{selectedSkill.name}</h4>
                  <div className={styles.badgeRow}>
                    <span className={styles.descBadge} style={{
                      borderColor: selectedSkill.level === "Master" ? "var(--neon-magenta)" :
                                   selectedSkill.level === "Expert" ? "var(--neon-cyan)" : "var(--neon-amber)",
                      color: selectedSkill.level === "Master" ? "var(--neon-magenta)" :
                             selectedSkill.level === "Expert" ? "var(--neon-cyan)" : "var(--neon-amber)",
                    }}>
                      {selectedSkill.level}
                    </span>
                    <span className={styles.descXpText}>XP Gauge: {selectedSkill.xp}/100</span>
                  </div>
                  <p className={styles.descText}>{selectedSkill.desc}</p>
                </div>
              ) : (
                <div className={styles.placeholderDesc}>
                  <p>👈 Select a spell/skill to inspect its attributes, descriptions, and XP progress.</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
