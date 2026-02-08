"use client";

import Link from "next/link";
import { ConcurrentExample } from "../../../after/components/ConcurrentExample";
import { ContextExample } from "../../../after/components/ContextExample";
import { ExpensiveComponent } from "../../../after/components/ExpensiveComponent";
import { ImageExample } from "../../../after/components/ImageExample";
import { KeyExample } from "../../../after/components/KeyExample";
import { ProfilerExample } from "../../../after/components/ProfilerExample";
import { SearchWithDebounce } from "../../../after/components/SearchWithDebounce";
import { VirtualizationExample } from "../../../after/components/VirtualizationExample";
import { WebWorkerExample } from "../../../after/components/WebWorkerExample";
import { PerformanceMonitor } from "../../../shared/components/PerformanceMonitor";

export default function AfterDemosPage() {
  return (
    <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <PerformanceMonitor position="top-right" />

      <h1 style={{ marginBottom: "0.5rem" }}>✅ Optimized Demos</h1>
      <p style={{ color: "#6b7280", marginBottom: "1rem" }}>
        Notice the improved performance with memoization, debouncing, and React
        18 features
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
          href="/after"
          style={{
            padding: "8px 16px",
            background: "#10b981",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          📜 Product List (Virtualized)
        </Link>
        <Link
          href="/before/demos"
          style={{
            padding: "8px 16px",
            background: "#ef4444",
            color: "#fff",
            textDecoration: "none",
            borderRadius: "6px",
            fontSize: "14px",
          }}
        >
          ❌ View Unoptimized →
        </Link>
      </nav>

      <div
        style={{
          background: "#d1fae5",
          padding: "1rem",
          borderRadius: "8px",
          marginBottom: "2rem",
          fontSize: "14px",
        }}
      >
        <strong>💡 Tip:</strong> Open your browser console (F12) to see render
        logs. Look for ✅ indicators showing efficient renders and optimized
        performance!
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
            1. Memoized Calculations (useMemo)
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
            2. Debounced Search (useCallback)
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
            3. Split Context Providers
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
            4. Concurrent Features (useTransition)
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
            5. Stable Keys + React.memo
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
            6. Optimized Images (next/image)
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
            7. Web Workers (Off Main Thread)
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
            8. Virtualized Lists (10k+ items)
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
            9. React Profiler (Measurement)
          </h2>
          <ProfilerExample />
        </section>
      </div>
    </main>
  );
}
