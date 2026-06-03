"use client";

import React, { useState } from "react";
import styles from "./QuestLog.module.css";
import { audioManager } from "@/utils/audio";

interface Quest {
  id: string;
  title: string;
  subtitle: string;
  period: string;
  status: "active" | "completed";
  objective: string;
  rewards: string[];
  description: string;
}

export default function QuestLog() {
  const [activeTab, setActiveTab] = useState<"completed" | "active">("completed");
  const [expandedQuestId, setExpandedQuestId] = useState<string | null>("quest-1");

  const quests: Quest[] = [
    {
      id: "quest-1",
      title: "Lead Web Developer @ TechNova Solutions",
      subtitle: "Full-Time Campaign",
      period: "2024 - PRESENT",
      status: "completed",
      objective: "Architect next-generation web portals and interactive dashboards utilizing Next.js.",
      rewards: ["+15,000 XP", "Mastery of React Server Components", "Deployment via Firebase App Hosting", "Lighthouse Score: 98%"],
      description: "Led a team of 4 to migrate legacy dashboards into Next.js App Router, increasing page load speed by 42%. Implemented secure Firestore authorization rules and real-time synchronization hooks, and established CI/CD deploy hooks."
    },
    {
      id: "quest-2",
      title: "Gameplay Programmer @ Starwave Studio",
      subtitle: "Contract Campaign",
      period: "2022 - 2024",
      status: "completed",
      objective: "Develop robust player controllers, UI systems, and object pooling libraries in Unity (C#).",
      rewards: ["+10,000 XP", "Advanced 2D/3D physics architecture", "Modular UI toolkit templates", "Optimized Frame Timing: 60FPS lock"],
      description: "Designed core movement controllers, double-jump physics, and grid inventory databases for an unannounced Metroidvania. Reduced draw calls and garbage collection spikes by implementing a custom game object pooling system."
    },
    {
      id: "quest-3",
      title: "Freelance Interactive Web Developer",
      subtitle: "Solo Quests",
      period: "2020 - 2022",
      status: "completed",
      objective: "Deliver customized WebGL simulations, local marketing portfolios, and Three.js 3D rigs.",
      rewards: ["+8,000 XP", "Proficiency in Three.js and Canvas math", "Cross-browser CSS layout mastery", "Client satisfaction: 100%"],
      description: "Created high-performance 3D visualization setups for local architectural clients using raw WebGL, canvas projection vectors, and Vanilla JS. Maintained full SEO optimization and fast bundle sizes."
    },
    {
      id: "quest-4",
      title: "Integrate LLM Agents & Playable Web Mechanics",
      subtitle: "Active Main Quest",
      period: "ONGOING",
      status: "active",
      objective: "Design responsive systems connecting Gemini AI engines directly to real-time canvas UI elements.",
      rewards: ["+5,000 XP", "Agentic architecture design", "Real-time state sync", "Next-gen portfolio unlock"],
      description: "Actively constructing modular Next.js application frameworks with backends that integrate LLMs. Fine-tuning low-latency prompt streams and compiling native WebGL modules for immediate in-browser playability."
    }
  ];

  const filteredQuests = quests.filter((q) => q.status === activeTab);

  const handleTabChange = (tab: "completed" | "active") => {
    audioManager.playClick();
    setActiveTab(tab);
    // Auto expand the first quest of the selected tab
    const firstQuest = quests.find((q) => q.status === tab);
    setExpandedQuestId(firstQuest ? firstQuest.id : null);
  };

  const handleQuestHeaderClick = (id: string) => {
    audioManager.playClick();
    setExpandedQuestId(expandedQuestId === id ? null : id);
  };

  const handleMouseEnter = () => {
    audioManager.playHover();
  };

  return (
    <section id="experience" className={styles.questSection}>
      <h2 className={`glitch-text ${styles.sectionTitle}`}>Quest Log</h2>
      <p className={styles.sectionSubtitle}>Professional Timeline & Campaign History</p>

      <div className={styles.questLayout}>
        {/* Left Side: Quest Tabs & List */}
        <div className={styles.questSidebar}>
          <div className={styles.tabWrapper}>
            <button
              onClick={() => handleTabChange("completed")}
              className={`${styles.tabBtn} ${activeTab === "completed" ? styles.activeCompleted : ""}`}
              onMouseEnter={handleMouseEnter}
            >
              🏆 Completed Quests ({quests.filter((q) => q.status === "completed").length})
            </button>
            <button
              onClick={() => handleTabChange("active")}
              className={`${styles.tabBtn} ${activeTab === "active" ? styles.activeActive : ""}`}
              onMouseEnter={handleMouseEnter}
            >
              ⚡ Active Quests ({quests.filter((q) => q.status === "active").length})
            </button>
          </div>

          <div className={styles.questList}>
            {filteredQuests.map((quest) => (
              <div
                key={quest.id}
                className={`${styles.questItem} ${expandedQuestId === quest.id ? styles.selectedItem : ""} ${quest.status === "active" ? styles.borderActive : styles.borderCompleted}`}
                onClick={() => handleQuestHeaderClick(quest.id)}
                onMouseEnter={handleMouseEnter}
              >
                <div className={styles.questItemHeader}>
                  <div className={styles.questItemDot} style={{
                    backgroundColor: quest.status === "active" ? "var(--neon-amber)" : "var(--neon-cyan)"
                  }}></div>
                  <div className={styles.questItemTitleWrapper}>
                    <h4 className={styles.questItemTitle}>{quest.title}</h4>
                    <span className={styles.questItemPeriod}>{quest.period}</span>
                  </div>
                </div>
                <div className={styles.questItemSubtitle}>{quest.subtitle}</div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Side: Quest Details Display */}
        <div className={styles.questDetailPanel}>
          {expandedQuestId ? (
            (() => {
              const activeQuest = quests.find((q) => q.id === expandedQuestId);
              if (!activeQuest) return null;

              return (
                <div className={styles.detailContainer}>
                  <div className={styles.detailHeader}>
                    <h3 className={styles.detailTitle}>{activeQuest.title}</h3>
                    <div className={styles.detailMeta}>
                      <span className={styles.periodBadge}>{activeQuest.period}</span>
                      <span className={`${styles.statusBadge} ${activeQuest.status === "active" ? styles.badgeActive : styles.badgeCompleted}`}>
                        {activeQuest.status.toUpperCase()}
                      </span>
                    </div>
                  </div>

                  <div className={styles.detailDivider}></div>

                  <div className={styles.detailSection}>
                    <h4 className={styles.detailSecTitle}>🎯 QUEST OBJECTIVE</h4>
                    <p className={styles.objectiveText}>{activeQuest.objective}</p>
                  </div>

                  <div className={styles.detailSection}>
                    <h4 className={styles.detailSecTitle}>📝 LOG DETAILS</h4>
                    <p className={styles.logText}>{activeQuest.description}</p>
                  </div>

                  <div className={styles.detailSection}>
                    <h4 className={styles.detailSecTitle}>💎 QUEST REWARDS</h4>
                    <div className={styles.rewardsGrid}>
                      {activeQuest.rewards.map((reward, idx) => (
                        <div key={idx} className={styles.rewardCard} onMouseEnter={handleMouseEnter}>
                          <span className={styles.rewardIcon}>🎁</span>
                          <span className={styles.rewardText}>{reward}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              );
            })()
          ) : (
            <div className={styles.placeholderDetail}>
              <p>📜 Select a quest from the log history to review its campaign description and rewards.</p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
