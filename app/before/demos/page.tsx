"use client";

import Link from "next/link";
import { ConcurrentExample } from "../../../before/components/ConcurrentExample";
import { ContextExample } from "../../../before/components/ContextExample";
import { ExpensiveComponent } from "../../../before/components/ExpensiveComponent";
import { ImageExample } from "../../../before/components/ImageExample";
import { KeyExample } from "../../../before/components/KeyExample";
import { ProfilerExample } from "../../../before/components/ProfilerExample";
import { SearchWithDebounce } from "../../../before/components/SearchWithDebounce";
import { VirtualizationExample } from "../../../before/components/VirtualizationExample";
import { WebWorkerExample } from "../../../before/components/WebWorkerExample";
import { PerformanceMonitor } from "../../../shared/components/PerformanceMonitor";

export default function BeforeDemosPage() {
  return (
    <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <PerformanceMonitor position="top-right" />

      <h1 style={{ marginBottom: "0.5rem" }}>❌ Unoptimized Demos</h1>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Watch the console and FPS monitor to see performance issues in action
      </p>

      <nav
        style={{
          display: "flex",
          gap: "8px",
          flexWrap: "wrap",
          marginBottom: "1.5rem",
        }}
      >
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
          ← Home
        </Link>
        <Link
          href="/compare"
          style={{
            padding: "8px 16px",
            background: "#3b82f6",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          🔄 Compare Side-by-Side
        </Link>
        <Link
          href="/before"
          style={{
            padding: "8px 16px",
            background: "#ef4444",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          📜 Product List (10k items)
        </Link>
        <Link
          href="/after/demos"
          style={{
            padding: "8px 16px",
            background: "#10b981",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          ✅ View Optimized →
        </Link>
      </nav>

      <div
        style={{
          background: "#fef3c7",
          padding: "1rem",
          borderRadius: "8px",
          marginBottom: "2rem",
          fontSize: "14px",
        }}
      >
        <strong>💡 Tip:</strong> Open your browser console (F12) to see render
        logs. Look for 🔴 indicators showing unnecessary re-renders and
        performance issues!
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: "1rem" }}>
        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            1. Expensive Calculations
          </h2>
          <ExpensiveComponent />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            2. Search (No Debounce)
          </h2>
          <SearchWithDebounce />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            3. Context Re-renders
          </h2>
          <ContextExample />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            4. Concurrent Updates
          </h2>
          <ConcurrentExample />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            5. Key Anti-Patterns
          </h2>
          <KeyExample />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            6. Image Loading
          </h2>
          <ImageExample />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            7. Main Thread Blocking
          </h2>
          <WebWorkerExample />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            8. Large Lists (No Virtualization)
          </h2>
          <VirtualizationExample />
        </section>

        <section>
          <h2
            style={{
              marginBottom: "0.5rem",
              fontSize: "18px",
              color: "#374151",
            }}
          >
            9. Performance Monitoring
          </h2>
          <ProfilerExample />
        </section>
      </div>
    </main>
  );
}
