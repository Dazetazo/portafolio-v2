"use client";

import React, { useEffect, useState } from "react";
import styles from "./Navbar.module.css";
import { audioManager } from "@/utils/audio";

export default function Navbar() {
  const [isMuted, setIsMuted] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    // Initial mute state
    setIsMuted(audioManager.getMuteState());

    // Subscribe to state changes
    const unsubscribe = audioManager.subscribe((muted) => {
      setIsMuted(muted);
    });

    // Simple scroll spy to highlight active section
    const handleScroll = () => {
      const sections = ["skills", "experience", "projects", "arcade", "contact"];
      const scrollPos = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPos >= top && scrollPos < top + height) {
            setActiveSection(section);
            return;
          }
        }
      }
      setActiveSection("");
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleNavClick = (sectionId: string) => {
    audioManager.playClick();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleToggleMute = () => {
    const nextMute = audioManager.toggleMute();
    if (!nextMute) {
      // play a quick sound upon unmuting to confirm
      audioManager.playHover();
    }
  };

  const handleMouseEnter = () => {
    audioManager.playHover();
  };

  return (
    <header className={styles.navbarHeader}>
      <div className={styles.navbarContainer}>
        {/* Logo */}
        <div
          className={styles.logo}
          onClick={() => {
            audioManager.playClick();
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          onMouseEnter={handleMouseEnter}
        >
          <span className={styles.logoSymbol}>👾</span>
          <span className={styles.logoText}>DIEGO VALENZUELA</span>
        </div>

        {/* Links */}
        <nav className={styles.navbarNav}>
          <button
            onClick={() => handleNavClick("skills")}
            className={`${styles.navLink} ${activeSection === "skills" ? styles.activeLink : ""}`}
            onMouseEnter={handleMouseEnter}
          >
            Stats
          </button>
          <button
            onClick={() => handleNavClick("experience")}
            className={`${styles.navLink} ${activeSection === "experience" ? styles.activeLink : ""}`}
            onMouseEnter={handleMouseEnter}
          >
            Quests
          </button>
          <button
            onClick={() => handleNavClick("projects")}
            className={`${styles.navLink} ${activeSection === "projects" ? styles.activeLink : ""}`}
            onMouseEnter={handleMouseEnter}
          >
            Showcase
          </button>
          <button
            onClick={() => handleNavClick("arcade")}
            className={`${styles.navLink} ${activeSection === "arcade" ? styles.activeLink : ""}`}
            onMouseEnter={handleMouseEnter}
          >
            Arcade
          </button>
          <button
            onClick={() => handleNavClick("contact")}
            className={`${styles.navLink} ${activeSection === "contact" ? styles.activeLink : ""}`}
            onMouseEnter={handleMouseEnter}
          >
            Transmit
          </button>
        </nav>

        {/* Audio Mute toggle */}
        <div className={styles.audioControl}>
          <button
            onClick={handleToggleMute}
            className={`${styles.muteBtn} ${isMuted ? styles.muted : ""}`}
            title={isMuted ? "Unmute audio effects" : "Mute audio effects"}
            onMouseEnter={handleMouseEnter}
          >
            {isMuted ? "🔇" : "🔊"}
          </button>
        </div>
      </div>
    </header>
  );
}
