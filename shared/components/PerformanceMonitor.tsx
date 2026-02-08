"use client";

import { useEffect, useState } from "react";

interface PerformanceMonitorProps {
  position?: "top-left" | "top-right" | "bottom-left" | "bottom-right";
}

export function PerformanceMonitor({
  position = "top-right",
}: PerformanceMonitorProps) {
  const [fps, setFps] = useState(0);
  const [memory, setMemory] = useState<number | null>(null);

  useEffect(() => {
    let frameCount = 0;
    let lastTime = performance.now();
    let animationId: number;

    const measure = () => {
      frameCount++;
      const now = performance.now();

      if (now - lastTime >= 1000) {
        setFps(frameCount);
        frameCount = 0;
        lastTime = now;

        // Check memory if available (Chrome only)
        if ((performance as any).memory) {
          setMemory(
            Math.round(
              (performance as any).memory.usedJSHeapSize / 1024 / 1024
            )
          );
        }
      }

      animationId = requestAnimationFrame(measure);
    };

    animationId = requestAnimationFrame(measure);

    return () => cancelAnimationFrame(animationId);
  }, []);

  const positionStyles: Record<string, React.CSSProperties> = {
    "top-left": { top: 10, left: 10 },
    "top-right": { top: 10, right: 10 },
    "bottom-left": { bottom: 10, left: 10 },
    "bottom-right": { bottom: 10, right: 10 },
  };

  const getFpsColor = (fps: number) => {
    if (fps >= 55) return "#10b981"; // Green
    if (fps >= 30) return "#f59e0b"; // Yellow
    return "#ef4444"; // Red
  };

  return (
    <div
      style={{
        position: "fixed",
        ...positionStyles[position],
        background: "rgba(0, 0, 0, 0.85)",
        color: "#fff",
        padding: "12px 16px",
        borderRadius: "8px",
        fontFamily: "monospace",
        fontSize: "14px",
        zIndex: 9999,
        minWidth: "120px",
        boxShadow: "0 4px 12px rgba(0,0,0,0.3)",
      }}
    >
      <div style={{ marginBottom: "8px", fontWeight: "bold", color: "#9ca3af" }}>
        📊 Performance
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        <span
          style={{
            width: "10px",
            height: "10px",
            borderRadius: "50%",
            background: getFpsColor(fps),
            display: "inline-block",
          }}
        />
        <span style={{ color: getFpsColor(fps), fontWeight: "bold" }}>
          {fps} FPS
        </span>
      </div>
      {memory !== null && (
        <div style={{ marginTop: "4px", color: "#9ca3af" }}>
          💾 {memory} MB
        </div>
      )}
    </div>
  );
}
