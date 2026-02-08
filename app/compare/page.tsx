"use client";

import Link from "next/link";
import { useState } from "react";

// Before components
import { ConcurrentExample as ConcurrentBefore } from "../../before/components/ConcurrentExample";
import { ContextExample as ContextBefore } from "../../before/components/ContextExample";
import { ExpensiveComponent as ExpensiveBefore } from "../../before/components/ExpensiveComponent";
import { ImageExample as ImageBefore } from "../../before/components/ImageExample";
import { KeyExample as KeyBefore } from "../../before/components/KeyExample";
import { ProfilerExample as ProfilerBefore } from "../../before/components/ProfilerExample";
import { SearchWithDebounce as SearchBefore } from "../../before/components/SearchWithDebounce";
import { VirtualizationExample as VirtualizationBefore } from "../../before/components/VirtualizationExample";
import { WebWorkerExample as WebWorkerBefore } from "../../before/components/WebWorkerExample";

// After components
import { ConcurrentExample as ConcurrentAfter } from "../../after/components/ConcurrentExample";
import { ContextExample as ContextAfter } from "../../after/components/ContextExample";
import { ExpensiveComponent as ExpensiveAfter } from "../../after/components/ExpensiveComponent";
import { ImageExample as ImageAfter } from "../../after/components/ImageExample";
import { KeyExample as KeyAfter } from "../../after/components/KeyExample";
import { ProfilerExample as ProfilerAfter } from "../../after/components/ProfilerExample";
import { SearchWithDebounce as SearchAfter } from "../../after/components/SearchWithDebounce";
import { VirtualizationExample as VirtualizationAfter } from "../../after/components/VirtualizationExample";
import { WebWorkerExample as WebWorkerAfter } from "../../after/components/WebWorkerExample";

// Performance Monitor
import { PerformanceMonitor } from "../../shared/components/PerformanceMonitor";

type DemoType =
  | "expensive"
  | "search"
  | "context"
  | "concurrent"
  | "keys"
  | "images"
  | "webworker"
  | "virtualization"
  | "profiler";

const DEMOS: { id: DemoType; label: string; description: string }[] = [
  {
    id: "expensive",
    label: "useMemo",
    description: "Expensive calculations",
  },
  {
    id: "search",
    label: "Debounce",
    description: "Search optimization",
  },
  {
    id: "context",
    label: "Context",
    description: "Context splitting",
  },
  {
    id: "concurrent",
    label: "Concurrent",
    description: "React 18 features",
  },
  {
    id: "keys",
    label: "Keys",
    description: "Proper key usage",
  },
  {
    id: "images",
    label: "Images",
    description: "next/image optimization",
  },
  {
    id: "webworker",
    label: "Web Worker",
    description: "Offload heavy work",
  },
  {
    id: "virtualization",
    label: "Virtualization",
    description: "Large lists (10k+)",
  },
  {
    id: "profiler",
    label: "Profiler",
    description: "Performance tracking",
  },
];

export default function ComparePage() {
  const [activeDemo, setActiveDemo] = useState<DemoType>("expensive");

  const renderBeforeComponent = () => {
    switch (activeDemo) {
      case "expensive":
        return <ExpensiveBefore />;
      case "search":
        return <SearchBefore />;
      case "context":
        return <ContextBefore />;
      case "concurrent":
        return <ConcurrentBefore />;
      case "keys":
        return <KeyBefore />;
      case "images":
        return <ImageBefore />;
      case "webworker":
        return <WebWorkerBefore />;
      case "virtualization":
        return <VirtualizationBefore />;
      case "profiler":
        return <ProfilerBefore />;
    }
  };

  const renderAfterComponent = () => {
    switch (activeDemo) {
      case "expensive":
        return <ExpensiveAfter />;
      case "search":
        return <SearchAfter />;
      case "context":
        return <ContextAfter />;
      case "concurrent":
        return <ConcurrentAfter />;
      case "keys":
        return <KeyAfter />;
      case "images":
        return <ImageAfter />;
      case "webworker":
        return <WebWorkerAfter />;
      case "virtualization":
        return <VirtualizationAfter />;
      case "profiler":
        return <ProfilerAfter />;
    }
  };

  return (
    <main
      style={{
        padding: "1rem",
        minHeight: "100vh",
        background: "#f3f4f6",
      }}
    >
      <PerformanceMonitor position="top-right" />

      {/* Header */}
      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          marginBottom: "1rem",
          flexWrap: "wrap",
          gap: "1rem",
        }}
      >
        <div>
          <h1 style={{ margin: 0, fontSize: "1.5rem" }}>
            🔄 Side-by-Side Comparison
          </h1>
          <p
            style={{
              margin: "0.25rem 0 0 0",
              color: "#6b7280",
              fontSize: "14px",
            }}
          >
            Compare unoptimized vs optimized components in real-time
          </p>
        </div>
        <Link
          href="/"
          style={{
            padding: "8px 16px",
            background: "#374151",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          ← Back to Home
        </Link>
      </div>

      {/* Demo Selector */}
      <div
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "1rem",
          padding: "1rem",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        {DEMOS.map((demo) => (
          <button
            key={demo.id}
            onClick={() => setActiveDemo(demo.id)}
            style={{
              padding: "10px 20px",
              background: activeDemo === demo.id ? "#3b82f6" : "#f3f4f6",
              color: activeDemo === demo.id ? "#fff" : "#374151",
              border: "none",
              borderRadius: "8px",
              cursor: "pointer",
              fontWeight: activeDemo === demo.id ? "600" : "400",
              transition: "all 0.2s",
            }}
          >
            <div style={{ fontSize: "14px" }}>{demo.label}</div>
            <div
              style={{
                fontSize: "11px",
                opacity: 0.8,
                marginTop: "2px",
              }}
            >
              {demo.description}
            </div>
          </button>
        ))}
      </div>

      {/* Tip Bar */}
      <div
        style={{
          background: "#fef3c7",
          padding: "12px 16px",
          borderRadius: "8px",
          marginBottom: "1rem",
          fontSize: "14px",
          display: "flex",
          alignItems: "center",
          gap: "8px",
        }}
      >
        <span>💡</span>
        <span>
          Open DevTools Console (F12) to see render logs. Compare the red 🔴
          (before) vs green ✅ (after) indicators!
        </span>
      </div>

      {/* Split View */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "1rem",
          minHeight: "500px",
        }}
      >
        {/* Before Panel */}
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              background: "#fef2f2",
              borderBottom: "3px solid #ef4444",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "20px" }}>❌</span>
            <div>
              <div style={{ fontWeight: "600", color: "#991b1b" }}>
                BEFORE (Unoptimized)
              </div>
              <div style={{ fontSize: "12px", color: "#b91c1c" }}>
                Watch for performance issues
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "1rem",
              maxHeight: "calc(100vh - 350px)",
              overflow: "auto",
            }}
          >
            {renderBeforeComponent()}
          </div>
        </div>

        {/* After Panel */}
        <div
          style={{
            background: "#fff",
            borderRadius: "12px",
            overflow: "hidden",
            boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
          }}
        >
          <div
            style={{
              background: "#d1fae5",
              borderBottom: "3px solid #10b981",
              padding: "12px 16px",
              display: "flex",
              alignItems: "center",
              gap: "8px",
            }}
          >
            <span style={{ fontSize: "20px" }}>✅</span>
            <div>
              <div style={{ fontWeight: "600", color: "#065f46" }}>
                AFTER (Optimized)
              </div>
              <div style={{ fontSize: "12px", color: "#047857" }}>
                Notice the improvements
              </div>
            </div>
          </div>
          <div
            style={{
              padding: "1rem",
              maxHeight: "calc(100vh - 350px)",
              overflow: "auto",
            }}
          >
            {renderAfterComponent()}
          </div>
        </div>
      </div>

      {/* Legend */}
      <div
        style={{
          marginTop: "1rem",
          padding: "16px",
          background: "#fff",
          borderRadius: "12px",
          boxShadow: "0 1px 3px rgba(0,0,0,0.1)",
        }}
      >
        <div style={{ fontWeight: "600", marginBottom: "12px" }}>
          📊 What to Look For:
        </div>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
            gap: "12px",
            fontSize: "14px",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                background: "#ef4444",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            >
              🔴
            </span>
            <span>Unnecessary re-renders (bad)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                background: "#10b981",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            >
              ✅
            </span>
            <span>Optimized renders (good)</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                background: "#374151",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            >
              FPS
            </span>
            <span>Monitor in top-right corner</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
            <span
              style={{
                background: "#3b82f6",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: "4px",
                fontSize: "12px",
              }}
            >
              Console
            </span>
            <span>Check DevTools for logs</span>
          </div>
        </div>
      </div>
    </main>
  );
}
