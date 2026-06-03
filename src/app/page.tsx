import React from "react";
import Starfield from "@/components/Starfield";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import SkillStats from "@/components/SkillStats";
import QuestLog from "@/components/QuestLog";
import ProjectsShowcase from "@/components/ProjectsShowcase";
import ArcadeGame from "@/components/ArcadeGame";
import ContactTerminal from "@/components/ContactTerminal";
import styles from "./page.module.css";

export default function Home() {
  return (
    <main className={styles.mainContainer}>
      {/* Background starfield */}
      <Starfield />

      {/* Navigation bar */}
      <Navbar />

      {/* Hero section */}
      <Hero />

      {/* Divider lines between major blocks */}
      <div className={styles.sectionDivider}></div>

      {/* Skills character stat sheet */}
      <SkillStats />

      <div className={styles.sectionDivider}></div>

      {/* Professional quest log timeline */}
      <QuestLog />

      <div className={styles.sectionDivider}></div>

      {/* Project portfolio list showcase */}
      <ProjectsShowcase />

      <div className={styles.sectionDivider}></div>

      {/* Playable canvas mini-game */}
      <ArcadeGame />

      <div className={styles.sectionDivider}></div>

      {/* Contact terminal shell */}
      <ContactTerminal />

      {/* Footer */}
      <footer className={styles.footer}>
        <div className={styles.footerContainer}>
          <div className={styles.footerSystemLogs}>
            <span>SYS_STATUS: ONLINE</span>
            <span className={styles.dividerDot}>•</span>
            <span>GRAPHICS: 60FPS</span>
            <span className={styles.dividerDot}>•</span>
            <span>PROTOCOL: HTTPS</span>
          </div>
          <p className={styles.copyrightText}>
            © {new Date().getFullYear()} DIEGO VALENZUELA. DESIGNED WITH VANILLA CSS & NEXT.JS.
          </p>
        </div>
      </footer>
    </main>
  );
}
