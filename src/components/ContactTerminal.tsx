"use client";

import React, { useState } from "react";
import styles from "./ContactTerminal.module.css";
import { audioManager } from "@/utils/audio";

type Step = "name" | "email" | "message" | "sending" | "complete";

export default function ContactTerminal() {
  const [step, setStep] = useState<Step>("name");
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: ""
  });
  const [terminalHistory, setTerminalHistory] = useState<string[]>([
    "Initializing transmission channel secure_socket_v4.2...",
    "Connection established to Diego / Dazetazo core server.",
    "Guest user detected. Executing contact_form.sh..."
  ]);

  const handleInputChange = (field: "name" | "email" | "message", val: string) => {
    setFormData((prev) => ({ ...prev, [field]: val }));
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    // Play subtle keystroke sound
    if (e.key !== "Shift" && e.key !== "Control" && e.key !== "Alt") {
      audioManager.playHover();
    }
  };

  const handleNextStep = (currentField: "name" | "email", nextStep: Step) => {
    if (!formData[currentField].trim()) {
      audioManager.playHit();
      setTerminalHistory((prev) => [
        ...prev,
        `ERROR: Field [${currentField.toUpperCase()}] cannot be empty.`
      ]);
      return;
    }

    if (currentField === "email" && !formData.email.includes("@")) {
      audioManager.playHit();
      setTerminalHistory((prev) => [
        ...prev,
        "ERROR: Invalid email format. Address must contain '@' operator."
      ]);
      return;
    }

    audioManager.playClick();
    setTerminalHistory((prev) => [
      ...prev,
      `> ENTER ${currentField.toUpperCase()}: ${formData[currentField]}`,
      `Verified. Moving to next input block.`
    ]);
    setStep(nextStep);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.message.trim()) {
      audioManager.playHit();
      setTerminalHistory((prev) => [
        ...prev,
        "ERROR: Message payload is empty. Cannot transmit null contents."
      ]);
      return;
    }

    audioManager.playClick();
    setTerminalHistory((prev) => [
      ...prev,
      `> ENTER MESSAGE: ${formData.message.substring(0, 30)}...`,
      "Compiling message packets...",
      "Encrypting transmission logs...",
      "Broadcasting signal..."
    ]);
    setStep("sending");

    // Simulate network delay
    setTimeout(() => {
      audioManager.playQuestComplete();
      setTerminalHistory((prev) => [
        ...prev,
        "SUCCESS: Message transmitted successfully!",
        "Quest Complete! Reward unlocked: Connection established.",
        "System idle."
      ]);
      setStep("complete");
    }, 1800);
  };

  const handleReset = () => {
    audioManager.playClick();
    setFormData({ name: "", email: "", message: "" });
    setTerminalHistory([
      "Re-initializing session...",
      "Guest user detected. Executing contact_form.sh..."
    ]);
    setStep("name");
  };

  return (
    <section id="contact" className={styles.contactSection}>
      <h2 className={`glitch-text ${styles.sectionTitle}`}>Transmit Signal</h2>
      <p className={styles.sectionSubtitle}>Send a message via terminal command</p>

      <div className={styles.terminalWindow}>
        {/* Terminal Header */}
        <div className={styles.terminalHeader}>
          <div className={styles.terminalButtons}>
            <span className={`${styles.btn} ${styles.btnRed}`} onClick={() => audioManager.playHit()}></span>
            <span className={`${styles.btn} ${styles.btnYellow}`} onClick={() => audioManager.playHover()}></span>
            <span className={`${styles.btn} ${styles.btnGreen}`} onClick={() => audioManager.playHover()}></span>
          </div>
          <div className={styles.terminalTitle}>dazetazo@portfolio:~ /contact_form.sh</div>
          <div className={styles.connectionIcon}>🛰️ CONNECTED</div>
        </div>

        {/* Terminal Content */}
        <div className={styles.terminalBody}>
          <div className={styles.logsWrapper}>
            {terminalHistory.map((line, idx) => (
              <div key={idx} className={`${styles.logLine} ${
                line.startsWith("ERROR") ? styles.logError :
                line.startsWith("SUCCESS") ? styles.logSuccess :
                line.startsWith(">") ? styles.logInputEcho : ""
              }`}>
                {line}
              </div>
            ))}
          </div>

          <form onSubmit={handleSubmit} className={styles.terminalForm}>
            {step === "name" && (
              <div className={styles.inputContainer}>
                <label className={styles.promptLabel}>guest@dazetazo:~$ ENTER NAME: &gt;</label>
                <input
                  type="text"
                  className={styles.terminalInput}
                  value={formData.name}
                  onChange={(e) => handleInputChange("name", e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  placeholder="Type your name..."
                />
                <button
                  type="button"
                  onClick={() => handleNextStep("name", "email")}
                  className={styles.terminalSubmitBtn}
                >
                  NEXT [ENTER]
                </button>
              </div>
            )}

            {step === "email" && (
              <div className={styles.inputContainer}>
                <label className={styles.promptLabel}>guest@dazetazo:~$ ENTER EMAIL: &gt;</label>
                <input
                  type="email"
                  className={styles.terminalInput}
                  value={formData.email}
                  onChange={(e) => handleInputChange("email", e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  placeholder="you@domain.com"
                />
                <button
                  type="button"
                  onClick={() => handleNextStep("email", "message")}
                  className={styles.terminalSubmitBtn}
                >
                  NEXT [ENTER]
                </button>
              </div>
            )}

            {step === "message" && (
              <div className={styles.textAreaContainer}>
                <div className={styles.promptLabel}>guest@dazetazo:~$ ENTER MESSAGE: &gt;</div>
                <textarea
                  className={styles.terminalTextArea}
                  value={formData.message}
                  onChange={(e) => handleInputChange("message", e.target.value)}
                  onKeyDown={handleKeyDown}
                  autoFocus
                  rows={4}
                  placeholder="Write your mission objective/message details..."
                />
                <button
                  type="submit"
                  className={`${styles.terminalSubmitBtn} ${styles.btnPulse}`}
                >
                  TRANSMIT SIGNAL
                </button>
              </div>
            )}

            {step === "sending" && (
              <div className={styles.loaderContainer}>
                <span className={styles.blinkingCursor}>🚀 BROADCASTING DATA SIGNAL...</span>
              </div>
            )}

            {step === "complete" && (
              <div className={styles.completeContainer}>
                <button
                  type="button"
                  onClick={handleReset}
                  className={styles.resetBtn}
                >
                  Clear Terminal & Restart
                </button>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
