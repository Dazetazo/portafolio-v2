"use client";

import React, { useEffect, useRef, useState } from "react";
import styles from "./ArcadeGame.module.css";
import { audioManager } from "@/utils/audio";

interface Player {
  x: number;
  y: number;
  width: number;
  height: number;
  speed: number;
  shootCooldown: number;
}

interface Projectile {
  x: number;
  y: number;
  radius: number;
  dy: number;
}

interface Enemy {
  x: number;
  y: number;
  width: number;
  height: number;
  color: string;
  points: number;
  dx: number;
}

interface Particle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  color: string;
  radius: number;
  alpha: number;
  decay: number;
}

export default function ArcadeGame() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);

  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [lives, setLives] = useState(3);
  const [gameState, setGameState] = useState<"start" | "playing" | "gameover" | "victory">("start");
  const [wave, setWave] = useState(1);

  // Use refs to access reactive state inside the high-frequency animation loop
  const gameStateRef = useRef(gameState);
  const scoreRef = useRef(score);
  const livesRef = useRef(lives);
  const waveRef = useRef(wave);

  useEffect(() => {
    gameStateRef.current = gameState;
  }, [gameState]);

  useEffect(() => {
    scoreRef.current = score;
  }, [score]);

  useEffect(() => {
    livesRef.current = lives;
  }, [lives]);

  useEffect(() => {
    waveRef.current = wave;
  }, [wave]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      const storedHighScore = localStorage.getItem("arcade_highscore");
      if (storedHighScore) {
        setHighScore(parseInt(storedHighScore, 10));
      }
    }
  }, []);

  const keysPressed = useRef<{ [key: string]: boolean }>({});

  const handleStartGame = () => {
    audioManager.playClick();
    setScore(0);
    setLives(3);
    setWave(1);
    setGameState("playing");
  };

  const handleRestartGame = () => {
    audioManager.playClick();
    setScore(0);
    setLives(3);
    setWave(1);
    setGameState("playing");
  };

  // Keyboard Event Handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      // Prevent scrolling for game controls
      if (["ArrowLeft", "ArrowRight", " ", "a", "d"].includes(e.key) && gameStateRef.current === "playing") {
        e.preventDefault();
      }
      keysPressed.current[e.key.toLowerCase()] = true;
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current[e.key.toLowerCase()] = false;
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
    };
  }, []);

  // Main Game Loop
  useEffect(() => {
    if (gameState !== "playing") return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;

    // Dimensions
    const width = (canvas.width = 600);
    const height = (canvas.height = 400);

    // Entities
    const player: Player = {
      x: width / 2 - 15,
      y: height - 40,
      width: 30,
      height: 20,
      speed: 5,
      shootCooldown: 0
    };

    let projectiles: Projectile[] = [];
    let enemies: Enemy[] = [];
    let particles: Particle[] = [];

    // Helper to spawn enemy waves
    const spawnEnemies = (currentWave: number) => {
      const cols = 6;
      const rows = 2 + Math.min(currentWave, 3);
      const enemyW = 32;
      const enemyH = 22;
      const gapX = 25;
      const gapY = 15;
      const startX = (width - (cols * enemyW + (cols - 1) * gapX)) / 2;
      const startY = 40;

      const newEnemies: Enemy[] = [];
      const waveColors = ["#00f0ff", "#ff0055", "#ffb700", "#cc00ff"];
      const color = waveColors[(currentWave - 1) % waveColors.length];

      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          newEnemies.push({
            x: startX + c * (enemyW + gapX),
            y: startY + r * (enemyH + gapY),
            width: enemyW,
            height: enemyH,
            color,
            points: (rows - r) * 10 * currentWave,
            dx: 0.5 + currentWave * 0.15 // Speed increases slightly with waves
          });
        }
      }
      return newEnemies;
    };

    enemies = spawnEnemies(waveRef.current);

    // Particles factory
    const createExplosion = (x: number, y: number, color: string) => {
      const numParticles = 12;
      for (let i = 0; i < numParticles; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = Math.random() * 2 + 1;
        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          color,
          radius: Math.random() * 2 + 1,
          alpha: 1,
          decay: Math.random() * 0.03 + 0.015
        });
      }
    };

    const updateGame = () => {
      // 1. Player Movement
      if (keysPressed.current["arrowleft"] || keysPressed.current["a"]) {
        player.x = Math.max(0, player.x - player.speed);
      }
      if (keysPressed.current["arrowright"] || keysPressed.current["d"]) {
        player.x = Math.min(width - player.width, player.x + player.speed);
      }

      // 2. Shooting Mechanics
      if (player.shootCooldown > 0) {
        player.shootCooldown--;
      }
      if (keysPressed.current[" "] && player.shootCooldown === 0) {
        audioManager.playShoot();
        projectiles.push({
          x: player.x + player.width / 2,
          y: player.y - 2,
          radius: 2.5,
          dy: -6
        });
        player.shootCooldown = 22; // frame cooldown
      }

      // 3. Projectile Updates
      projectiles = projectiles.filter((p) => {
        p.y += p.dy;
        return p.y > 0;
      });

      // 4. Enemy Movement & Collision Checks
      let hitSideWall = false;
      enemies.forEach((enemy) => {
        enemy.x += enemy.dx;
        if (enemy.x <= 0 || enemy.x + enemy.width >= width) {
          hitSideWall = true;
        }
      });

      if (hitSideWall) {
        enemies.forEach((enemy) => {
          enemy.dx = -enemy.dx;
          enemy.y += 12; // Descend
        });
      }

      // 5. Collisions: Projectile vs Enemy
      for (let pIdx = projectiles.length - 1; pIdx >= 0; pIdx--) {
        const p = projectiles[pIdx];
        for (let eIdx = enemies.length - 1; eIdx >= 0; eIdx--) {
          const e = enemies[eIdx];

          // Box collision
          if (
            p.x >= e.x &&
            p.x <= e.x + e.width &&
            p.y >= e.y &&
            p.y <= e.y + e.height
          ) {
            // Hit!
            audioManager.playHit();
            createExplosion(e.x + e.width / 2, e.y + e.height / 2, e.color);
            setScore((s) => {
              const newScore = s + e.points;
              // Check high score
              if (newScore > highScore) {
                setHighScore(newScore);
                localStorage.setItem("arcade_highscore", String(newScore));
              }
              return newScore;
            });

            // Remove enemy & projectile
            enemies.splice(eIdx, 1);
            projectiles.splice(pIdx, 1);
            break; // Break inner loop
          }
        }
      }

      // 6. Collisions: Enemy vs Player
      for (let i = enemies.length - 1; i >= 0; i--) {
        const e = enemies[i];
        
        // Touch base or player
        if (
          e.y + e.height >= player.y &&
          e.x + e.width >= player.x &&
          e.x <= player.x + player.width
        ) {
          // Lose life
          audioManager.playExplosion();
          createExplosion(player.x + player.width / 2, player.y + player.height / 2, "#ff0000");
          setLives((l) => {
            const nextLives = l - 1;
            if (nextLives <= 0) {
              setGameState("gameover");
            }
            return nextLives;
          });
          
          // Reset wave enemies and clear projectiles
          enemies = spawnEnemies(waveRef.current);
          projectiles = [];
          player.x = width / 2 - 15;
          break;
        }

        // Touch bottom boundary
        if (e.y + e.height >= height - 20) {
          audioManager.playExplosion();
          setGameState("gameover");
          break;
        }
      }

      // 7. Wave Victory Transition
      if (enemies.length === 0 && gameStateRef.current === "playing") {
        audioManager.playQuestComplete();
        const nextWave = waveRef.current + 1;
        setWave(nextWave);
        enemies = spawnEnemies(nextWave);
        projectiles = [];
      }

      // 8. Particles Update
      particles = particles.filter((part) => {
        part.x += part.vx;
        part.y += part.vy;
        part.alpha -= part.decay;
        return part.alpha > 0;
      });
    };

    const drawGame = () => {
      ctx.clearRect(0, 0, width, height);

      // Draw background space grids
      ctx.strokeStyle = "rgba(0, 240, 255, 0.05)";
      ctx.lineWidth = 1;
      const gridSize = 25;
      for (let x = 0; x < width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, height);
        ctx.stroke();
      }
      for (let y = 0; y < height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }

      // Draw Player Ship (Neon arcade style triangle)
      ctx.shadowBlur = 8;
      ctx.shadowColor = "var(--neon-cyan)";
      ctx.strokeStyle = "var(--neon-cyan)";
      ctx.fillStyle = "rgba(0, 240, 255, 0.1)";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(player.x + player.width / 2, player.y);
      ctx.lineTo(player.x + player.width, player.y + player.height);
      ctx.lineTo(player.x, player.y + player.height);
      ctx.closePath();
      ctx.stroke();
      ctx.fill();

      // Draw Projectiles
      ctx.shadowBlur = 4;
      ctx.shadowColor = "var(--neon-cyan)";
      ctx.fillStyle = "var(--neon-cyan)";
      projectiles.forEach((p) => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      // Draw Enemies (retro space invader blocks)
      enemies.forEach((e) => {
        ctx.shadowBlur = 8;
        ctx.shadowColor = e.color;
        ctx.fillStyle = e.color;
        ctx.fillRect(e.x, e.y, e.width, e.height);

        // draw eye slits
        ctx.fillStyle = "#0c0c1a";
        ctx.fillRect(e.x + 6, e.y + 6, 4, 4);
        ctx.fillRect(e.x + e.width - 10, e.y + 6, 4, 4);
      });

      // Draw Particle Explosions
      particles.forEach((part) => {
        ctx.shadowBlur = 4;
        ctx.shadowColor = part.color;
        ctx.fillStyle = part.color;
        ctx.globalAlpha = part.alpha;
        ctx.beginPath();
        ctx.arc(part.x, part.y, part.radius, 0, Math.PI * 2);
        ctx.fill();
      });
      ctx.globalAlpha = 1; // reset alpha

      // Reset shadows
      ctx.shadowBlur = 0;
    };

    const loop = () => {
      if (gameStateRef.current !== "playing") return;
      updateGame();
      drawGame();
      animationFrameId = requestAnimationFrame(loop);
    };

    loop();

    return () => {
      cancelAnimationFrame(animationFrameId);
    };
  }, [gameState]);

  return (
    <section id="arcade" className={styles.arcadeSection}>
      <h2 className={`glitch-text ${styles.sectionTitle}`}>Retro Arcade</h2>
      <p className={styles.sectionSubtitle}>Test your coordinates against the grid</p>

      <div className={styles.arcadeCabinet} ref={containerRef}>
        {/* CRT Screen Bezel */}
        <div className={styles.bezel}>
          {/* Header Panel info */}
          <div className={styles.scorePanel}>
            <div className={styles.scoreBlock}>
              <span className={styles.hudLabel}>SCORE:</span>
              <span className={styles.hudVal}>{score}</span>
            </div>
            <div className={styles.scoreBlock}>
              <span className={styles.hudLabel}>HIGH:</span>
              <span className={styles.hudVal}>{highScore}</span>
            </div>
            <div className={styles.scoreBlock}>
              <span className={styles.hudLabel}>WAVE:</span>
              <span className={styles.hudVal}>{wave}</span>
            </div>
            <div className={styles.scoreBlock}>
              <span className={styles.hudLabel}>LIVES:</span>
              <span className={styles.hudLives}>
                {lives > 0 ? "👾".repeat(lives) : "DEAD"}
              </span>
            </div>
          </div>

          <div className={styles.screenWrapper}>
            <canvas ref={canvasRef} className={styles.gameCanvas} />

            {/* overlay screen displays */}
            {gameState === "start" && (
              <div className={styles.screenOverlay}>
                <h3 className={styles.gameLogo}>NEO INVADERS</h3>
                <p className={styles.gameInstructions}>
                  Use <span className={styles.key}>A</span> / <span className={styles.key}>D</span> or{" "}
                  <span className={styles.key}>←</span> / <span className={styles.key}>→</span> to move
                </p>
                <p className={styles.gameInstructions}>
                  Press <span className={styles.key}>SPACEBAR</span> to shoot
                </p>
                <button className={`neon-btn ${styles.startBtn}`} onClick={handleStartGame}>
                  Insert Coin & Play
                </button>
              </div>
            )}

            {gameState === "gameover" && (
              <div className={styles.screenOverlay}>
                <h3 className={styles.gameOverTitle}>GAME OVER</h3>
                <p className={styles.finalScore}>FINAL SCORE: {score}</p>
                <p className={styles.finalScore}>HIGH SCORE: {highScore}</p>
                <button className={`neon-btn neon-btn-magenta ${styles.startBtn}`} onClick={handleRestartGame}>
                  Try Again
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Arcade controls deck mock */}
        <div className={styles.controlsDeck}>
          <div className={styles.joystickBase}>
            <div className={styles.joystickLever}></div>
          </div>
          <div className={styles.buttonsGroup}>
            <div className={`${styles.actionBtn} ${styles.btnCyan}`} onClick={() => keysPressed.current[" "] = true} onMouseUp={() => keysPressed.current[" "] = false}></div>
            <div className={`${styles.actionBtn} ${styles.btnMagenta}`}></div>
          </div>
          <p className={styles.deckLabel}>SYSTEM READY - INSERT COIN</p>
        </div>
      </div>
    </section>
  );
}
