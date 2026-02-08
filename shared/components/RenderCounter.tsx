"use client";

import { useEffect, useRef } from "react";

interface RenderCounterProps {
  label: string;
  variant?: "success" | "error";
}

export function RenderCounter({ label, variant = "error" }: RenderCounterProps) {
  const renderCount = useRef(0);
  const lastRenderTime = useRef<number>(Date.now());

  renderCount.current++;
  const timeSinceLastRender = Date.now() - lastRenderTime.current;
  lastRenderTime.current = Date.now();

  const isSuccess = variant === "success";
  const bgColor = isSuccess ? "#d1fae5" : "#fef2f2";
  const borderColor = isSuccess ? "#10b981" : "#ef4444";
  const textColor = isSuccess ? "#065f46" : "#991b1b";

  useEffect(() => {
    console.log(
      `${isSuccess ? "✅" : "🔴"} ${label} rendered (count: ${renderCount.current})`
    );
  });

  return (
    <div
      style={{
        display: "inline-flex",
        alignItems: "center",
        gap: "8px",
        background: bgColor,
        border: `1px solid ${borderColor}`,
        padding: "4px 12px",
        borderRadius: "20px",
        fontSize: "12px",
        fontWeight: 500,
        color: textColor,
      }}
    >
      <span>{isSuccess ? "✅" : "🔴"}</span>
      <span>{label}</span>
      <span
        style={{
          background: borderColor,
          color: "#fff",
          padding: "2px 8px",
          borderRadius: "12px",
          fontWeight: "bold",
        }}
      >
        {renderCount.current}x
      </span>
      {timeSinceLastRender < 100 && renderCount.current > 1 && (
        <span style={{ fontSize: "10px", opacity: 0.7 }}>
          ({timeSinceLastRender}ms ago)
        </span>
      )}
    </div>
  );
}
