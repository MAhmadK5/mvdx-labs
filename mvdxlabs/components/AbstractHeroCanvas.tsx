"use client";

import { useEffect, useRef } from "react";

export default function AbstractHeroCanvas() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);
    let time = 0;

    const mouse = { x: width * 0.65, y: height * 0.5, targetX: width * 0.65, targetY: height * 0.5 };

    const handleResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };

    const handleMouseMove = (e: MouseEvent) => {
      const rect = canvas.getBoundingClientRect();
      mouse.targetX = e.clientX - rect.left;
      mouse.targetY = e.clientY - rect.top;
    };

    window.addEventListener("resize", handleResize);
    window.addEventListener("mousemove", handleMouseMove);

    // Floating luminous embers
    const particles = Array.from({ length: 28 }, (_, i) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 2.2 + 0.8,
      speedX: (Math.random() - 0.5) * 0.4,
      speedY: -Math.random() * 0.5 - 0.15,
      alpha: Math.random() * 0.6 + 0.2,
      orange: i % 2 === 0,
    }));

    const render = () => {
      time += 0.012;
      mouse.x += (mouse.targetX - mouse.x) * 0.05;
      mouse.y += (mouse.targetY - mouse.y) * 0.05;

      // Pure pitch-black clear
      ctx.fillStyle = "#000000";
      ctx.fillRect(0, 0, width, height);

      // 1. Dynamic Flowing Aurora / Nebula Glows
      const orb1X = width * 0.68 + Math.sin(time * 0.7) * 90 + (mouse.x - width / 2) * 0.08;
      const orb1Y = height * 0.48 + Math.cos(time * 0.6) * 70 + (mouse.y - height / 2) * 0.08;
      const grad1 = ctx.createRadialGradient(orb1X, orb1Y, 10, orb1X, orb1Y, width * 0.42);
      grad1.addColorStop(0, "rgba(255, 77, 0, 0.26)");
      grad1.addColorStop(0.45, "rgba(255, 77, 0, 0.08)");
      grad1.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad1;
      ctx.fillRect(0, 0, width, height);

      const orb2X = width * 0.28 + Math.cos(time * 0.5) * 80;
      const orb2Y = height * 0.65 + Math.sin(time * 0.8) * 60;
      const grad2 = ctx.createRadialGradient(orb2X, orb2Y, 10, orb2X, orb2Y, width * 0.35);
      grad2.addColorStop(0, "rgba(255, 130, 50, 0.12)");
      grad2.addColorStop(1, "rgba(0, 0, 0, 0)");
      ctx.fillStyle = grad2;
      ctx.fillRect(0, 0, width, height);

      // 2. Abstract Flowing Parametric Silk Waves (Zero Grid Lines)
      const waveCount = 14;
      for (let w = 0; w < waveCount; w++) {
        ctx.beginPath();
        const progress = w / waveCount;
        const baseY = height * (0.28 + progress * 0.48);

        for (let x = 0; x <= width; x += 12) {
          const normX = x / width;
          const distToMouse = Math.hypot(x - mouse.x, baseY - mouse.y);
          const mousePull = Math.max(0, 1 - distToMouse / 320) * 45;

          const y =
            baseY +
            Math.sin(normX * 4.5 + time + w * 0.35) * (38 + w * 2) +
            Math.cos(normX * 2.2 - time * 0.8 + w * 0.2) * 26 +
            Math.sin(time * 1.4 + w) * mousePull;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        const isHighlight = w % 3 === 0;
        ctx.strokeStyle = isHighlight
          ? `rgba(255, 77, 0, ${0.14 + progress * 0.22})`
          : `rgba(255, 255, 255, ${0.03 + progress * 0.06})`;
        ctx.lineWidth = isHighlight ? 1.5 : 0.9;
        ctx.stroke();
      }

      // 3. Drifting Signal-Orange & White Embers
      for (const p of particles) {
        p.x += p.speedX;
        p.y += p.speedY;

        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = p.orange
          ? `rgba(255, 77, 0, ${p.alpha})`
          : `rgba(255, 255, 255, ${p.alpha * 0.5})`;
        ctx.fill();
      }

      animationFrameId = requestAnimationFrame(render);
    };

    render();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("mousemove", handleMouseMove);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 z-0 h-full w-full"
    />
  );
}