"use client";

import React, { useEffect, useState } from "react";
import styles from "./Hero.module.css";
import { audioManager } from "@/utils/audio";

export default function Hero() {
  const [subTitle, setSubTitle] = useState("Web Developer");
  const words = ["Web Developer", "Game Developer", "UI/UX Creator", "Problem Solver"];
  const [wordIdx, setWordIdx] = useState(0);
  const [isDeleting, setIsDeleting] = useState(false);
  const [text, setText] = useState("");
  const typingSpeed = 100;

  // Typewriter effect logic
  useEffect(() => {
    let timer: NodeJS.Timeout;
    const activeWord = words[wordIdx];

    if (isDeleting) {
      timer = setTimeout(() => {
        setText(activeWord.substring(0, text.length - 1));
      }, typingSpeed / 2);
    } else {
      timer = setTimeout(() => {
        setText(activeWord.substring(0, text.length + 1));
      }, typingSpeed);
    }

    if (!isDeleting && text === activeWord) {
      timer = setTimeout(() => setIsDeleting(true), 2000); // Wait before delete
    } else if (isDeleting && text === "") {
      setIsDeleting(false);
      setWordIdx((prev) => (prev + 1) % words.length);
    }

    return () => clearTimeout(timer);
  }, [text, isDeleting, wordIdx]);

  const handleCtaClick = (sectionId: string) => {
    audioManager.playClick();
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleMouseEnter = () => {
    audioManager.playHover();
  };

  return (
    <section className={styles.heroSection}>
      <div className="grid-bg" />

      <div className={styles.contentWrapper}>
        <div className={styles.systemTerminal}>
          <div className={styles.terminalDot}></div>
          <span className={styles.terminalText}>SYSTEM BOOT: SUCCESSFUL</span>
        </div>

        <h1 className={`${styles.mainTitle} glitch-text`}>Diego / Dazetazo</h1>
        
        <h2 className={styles.subTitle}>
          &lt; <span className={styles.typingText}>{text}</span>
          <span className={styles.cursor}>|</span> &gt;
        </h2>

        <p className={styles.heroDesc}>
          Bridging high-performance Next.js architectures with immersive 2D/3D in-browser game canvas dynamics.
        </p>

        {/* CTA Buttons */}
        <div className={styles.ctaRow}>
          <button
            onClick={() => handleCtaClick("arcade")}
            className="neon-btn"
            onMouseEnter={handleMouseEnter}
          >
            🕹️ Play Arcade
          </button>
          <button
            onClick={() => handleCtaClick("experience")}
            className="neon-btn neon-btn-magenta"
            onMouseEnter={handleMouseEnter}
          >
            📜 View Quests
          </button>
        </div>
      </div>
    </section>
  );
}
