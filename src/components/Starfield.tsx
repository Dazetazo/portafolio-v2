"use client";

import React, { useEffect, useRef } from "react";
import styles from "./Starfield.module.css";

interface Star {
  x: number;
  y: number;
  z: number;
  color: string;
  size: number;
}

export default function Starfield() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const numStars = 100;
    const stars: Star[] = [];

    // Colors aligned with cyberpunk theme
    const starColors = ["#ffffff", "#00f0ff", "#ff0055", "#ffb700"];

    // Initialize stars
    for (let i = 0; i < numStars; i++) {
      stars.push({
        x: Math.random() * width,
        y: Math.random() * height,
        z: Math.random() * width,
        color: starColors[Math.floor(Math.random() * starColors.length)],
        size: Math.random() * 1.5 + 0.5,
      });
    }

    let mouseX = width / 2;
    let mouseY = height / 2;

    const handleMouseMove = (e: MouseEvent) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
    };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };

    window.addEventListener("mousemove", handleMouseMove);
    window.addEventListener("resize", handleResize);

    const speed = 0.8;

    const animate = () => {
      ctx.fillStyle = "rgba(6, 6, 12, 0.2)"; // Fade trail for speed effect
      ctx.fillRect(0, 0, width, height);

      stars.forEach((star) => {
        // Move stars forward on z axis
        star.z -= speed;

        if (star.z <= 0) {
          star.z = width;
          star.x = Math.random() * width;
          star.y = Math.random() * height;
        }

        // Project 3D coordinates to 2D
        const px = ((star.x - width / 2) * (width / star.z)) + width / 2;
        const py = ((star.y - height / 2) * (width / star.z)) + height / 2;

        // Shift slightly towards mouse
        const dx = (mouseX - width / 2) * 0.05;
        const dy = (mouseY - height / 2) * 0.05;

        // Scale size based on proximity
        const size = star.size * (width / star.z);

        // Draw star if within bounds
        if (px >= 0 && px <= width && py >= 0 && py <= height) {
          ctx.beginPath();
          ctx.arc(px + dx, py + dy, size, 0, Math.PI * 2);
          ctx.fillStyle = star.color;
          ctx.shadowBlur = size * 2;
          ctx.shadowColor = star.color;
          ctx.fill();
        }
      });

      // Draw subtle mouse interactive grid highlight (optional effect)
      ctx.shadowBlur = 0; // reset shadow

      animationFrameId = requestAnimationFrame(animate);
    };

    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("resize", handleResize);
    };
  }, []);

  return <canvas ref={canvasRef} className={styles.starfieldCanvas} />;
}
