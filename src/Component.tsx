import { useEffect, useMemo, useRef } from "react";
import { motion } from "framer-motion";

type FaultyTerminalBackgroundProps = {
  scale?: number;
  gridMul?: [number, number];
  digitSize?: number;
  timeScale?: number;
  pause?: boolean;
  scanlineIntensity?: number;
  glitchAmount?: number;
  flickerAmount?: number;
  noiseAmp?: number;
  chromaticAberration?: number;
  dither?: number;
  curvature?: number;
  tint?: string;
  mouseReact?: boolean;
  mouseStrength?: number;
  pageLoadAnimation?: boolean;
  brightness?: number;
  className?: string;
};

const GLYPHS = "0123456789ABCDEF@#$%&*▓▒░";

function clamp(value: number, min: number, max: number) {
  return Math.min(max, Math.max(min, value));
}

function hexToRgb(hex: string): [number, number, number] {
  const normalized = hex.replace("#", "").trim();
  const value =
    normalized.length === 3
      ? normalized
          .split("")
          .map((char) => char + char)
          .join("")
      : normalized;

  if (!/^[\da-fA-F]{6}$/.test(value)) return [182, 255, 204];

  return [
    Number.parseInt(value.slice(0, 2), 16),
    Number.parseInt(value.slice(2, 4), 16),
    Number.parseInt(value.slice(4, 6), 16),
  ];
}

export function FaultyTerminalBackground({
  scale = 1.5,
  gridMul = [2, 1],
  digitSize = 1.1,
  timeScale = 1,
  pause = false,
  scanlineIntensity = 1,
  glitchAmount = 1.2,
  flickerAmount = 1,
  noiseAmp = 1,
  chromaticAberration = 1,
  dither = 0.1,
  curvature = 0.12,
  tint = "#b6ffcc",
  mouseReact = true,
  mouseStrength = 0.5,
  pageLoadAnimation = true,
  brightness = 1,
  className,
}: FaultyTerminalBackgroundProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const mouseRef = useRef<{ x: number; y: number } | null>(null);
  const tintRgb = useMemo(() => hexToRgb(tint), [tint]);

  useEffect(() => {
    if (!mouseReact) {
      mouseRef.current = null;
      return;
    }

    const handleMove = (event: MouseEvent) => {
      mouseRef.current = { x: event.clientX, y: event.clientY };
    };

    window.addEventListener("mousemove", handleMove);
    return () => window.removeEventListener("mousemove", handleMove);
  }, [mouseReact]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const context = canvas.getContext("2d");
    if (!context) return;

    let rafId = 0;
    const dpr = Math.max(1, window.devicePixelRatio || 1);

    const resizeCanvas = () => {
      const width = Math.max(1, Math.floor(window.innerWidth * dpr));
      const height = Math.max(1, Math.floor(window.innerHeight * dpr));

      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
      }
    };

    resizeCanvas();
    window.addEventListener("resize", resizeCanvas);

    const render = (time: number) => {
      resizeCanvas();
      const width = canvas.width;
      const height = canvas.height;

      if (!pause) {
        context.fillStyle = "rgba(3, 7, 10, 0.3)";
        context.fillRect(0, 0, width, height);

        const stepX = Math.max(10, Math.floor((18 / scale) * gridMul[0] * dpr));
        const stepY = Math.max(10, Math.floor((18 / scale) * gridMul[1] * dpr));
        const fontSize = Math.max(10, Math.floor(stepY * digitSize * 0.75));
        const rows = Math.ceil(height / stepY);
        const columns = Math.ceil(width / stepX);
        const tick = (time * 0.001 * timeScale) % 1000;
        const density = clamp(0.22 + noiseAmp * 0.08, 0.08, 0.65);

        context.save();
        context.textBaseline = "top";
        context.font = `${fontSize}px ui-monospace, SFMono-Regular, Menlo, monospace`;

        for (let column = 0; column < columns; column += 1) {
          if (Math.random() > density) continue;
          const row = Math.floor((tick * (15 + column * 0.07) + column * 1.7) % rows);
          const char = GLYPHS[Math.floor(Math.random() * GLYPHS.length)];
          const alpha = clamp(0.15 + Math.random() * 0.6, 0.12, 0.85);
          context.fillStyle = `rgba(${tintRgb[0]}, ${tintRgb[1]}, ${tintRgb[2]}, ${alpha})`;
          context.fillText(char, column * stepX, row * stepY);
        }
        context.restore();

        if (mouseRef.current && mouseReact) {
          const radius = Math.max(width, height) * (0.2 + mouseStrength * 0.25);
          const gradient = context.createRadialGradient(
            mouseRef.current.x * dpr,
            mouseRef.current.y * dpr,
            0,
            mouseRef.current.x * dpr,
            mouseRef.current.y * dpr,
            radius,
          );
          gradient.addColorStop(
            0,
            `rgba(${tintRgb[0]}, ${tintRgb[1]}, ${tintRgb[2]}, ${0.22 * mouseStrength})`,
          );
          gradient.addColorStop(1, "rgba(0, 0, 0, 0)");
          context.fillStyle = gradient;
          context.fillRect(0, 0, width, height);
        }

        if (Math.random() < 0.025 * clamp(glitchAmount, 0, 5)) {
          const y = Math.random() * height;
          const h = Math.max(2, (1 + Math.random() * 14) * glitchAmount * dpr);
          context.fillStyle = `rgba(255, 255, 255, ${0.04 + glitchAmount * 0.02})`;
          context.fillRect(0, y, width, h);
        }
      }

      rafId = window.requestAnimationFrame(render);
    };

    rafId = window.requestAnimationFrame(render);
    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, [
    dither,
    digitSize,
    glitchAmount,
    gridMul,
    mouseReact,
    mouseStrength,
    noiseAmp,
    pause,
    scale,
    timeScale,
    tintRgb,
  ]);

  const rootClassName = ["relative overflow-hidden", className].filter(Boolean).join(" ");
  const scanlineOpacity = clamp(0.08 + scanlineIntensity * 0.17, 0.05, 0.45);
  const flickerOpacity = clamp(0.05 + flickerAmount * 0.03, 0.04, 0.22);
  const glitchOpacity = clamp(0.02 + glitchAmount * 0.04, 0.02, 0.35);
  const cornerRadiusPx = Math.round(clamp(curvature, 0, 0.6) * 60);

  return (
    <div
      className={rootClassName}
      style={{
        filter: `brightness(${brightness})`,
        borderRadius: `${cornerRadiusPx}px`,
      }}
    >
      <canvas ref={canvasRef} className="absolute inset-0 h-full w-full" aria-hidden />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          mixBlendMode: "screen",
          opacity: clamp(chromaticAberration * 0.08, 0, 0.35),
          boxShadow: `inset -1px 0 0 rgba(255,0,0,0.2), inset 1px 0 0 rgba(0,180,255,0.2)`,
        }}
      />

      <div
        aria-hidden
        className="pointer-events-none absolute inset-0"
        style={{
          opacity: scanlineOpacity,
          backgroundImage:
            "repeating-linear-gradient(to bottom, rgba(255,255,255,0.08) 0px, rgba(255,255,255,0.08) 1px, rgba(0,0,0,0) 2px, rgba(0,0,0,0) 4px)",
        }}
      />

      <div
        aria-hidden
        className="animate-terminal-flicker pointer-events-none absolute inset-0"
        style={{
          opacity: flickerOpacity,
          background:
            "radial-gradient(circle at 50% 30%, rgba(255,255,255,0.14), rgba(0,0,0,0) 70%)",
        }}
      />

      <div
        aria-hidden
        className="animate-terminal-glitch pointer-events-none absolute inset-0"
        style={{
          opacity: glitchOpacity,
          background:
            "linear-gradient(90deg, rgba(255,0,0,0.15), rgba(0,0,0,0) 35%, rgba(0,255,255,0.15))",
        }}
      />

      {pageLoadAnimation && (
        <motion.div
          initial={{ opacity: 1 }}
          animate={{ opacity: 0 }}
          transition={{ duration: 1.1, ease: "easeOut" }}
          className="pointer-events-none absolute inset-0 bg-black"
        />
      )}
    </div>
  );
}
