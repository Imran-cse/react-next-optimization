import Link from "next/link";

export default function HomePage() {
  return (
    <main style={{ padding: "2rem", maxWidth: "1200px", margin: "0 auto" }}>
      <h1 style={{ marginBottom: "0.5rem" }}>
        🚀 React & Next.js Optimization Demo
      </h1>
      <p style={{ color: "#6b7280", marginBottom: "2rem" }}>
        Interactive demonstrations of performance optimization techniques
      </p>

      {/* Quick Compare - Main CTA */}
      <Link
        href="/compare"
        style={{
          display: "block",
          background: "linear-gradient(135deg, #3b82f6 0%, #8b5cf6 100%)",
          padding: "1.5rem 2rem",
          borderRadius: "12px",
          textDecoration: "none",
          color: "#fff",
          marginBottom: "2rem",
          boxShadow: "0 4px 15px rgba(59, 130, 246, 0.3)",
        }}
      >
        <h2 style={{ margin: 0, display: "flex", alignItems: "center", gap: "10px" }}>
          🔄 Side-by-Side Comparison
          <span style={{ fontSize: "14px", fontWeight: "normal", opacity: 0.9 }}>
            (Recommended)
          </span>
        </h2>
        <p style={{ margin: "0.5rem 0 0 0", opacity: 0.9 }}>
          Compare unoptimized vs optimized components in real-time with FPS monitor
        </p>
      </Link>

      {/* Demo Versions */}
      <div
        style={{
          background: "#f3f4f6",
          padding: "1.5rem",
          borderRadius: "12px",
          marginBottom: "2rem",
        }}
      >
        <h2 style={{ marginTop: 0 }}>Choose a Demo Version:</h2>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1rem", marginTop: "1rem" }}>
          <Link
            href="/before"
            style={{
              background: "#fef2f2",
              border: "2px solid #ef4444",
              padding: "1.25rem",
              borderRadius: "8px",
              textDecoration: "none",
              color: "inherit",
              display: "block",
            }}
          >
            <h3 style={{ margin: 0, color: "#ef4444" }}>
              ❌ Unoptimized
            </h3>
            <p style={{ margin: "0.5rem 0 0 0", fontSize: "14px" }}>
              See common performance problems
            </p>
          </Link>

          <Link
            href="/after"
            style={{
              background: "#f0fdf4",
              border: "2px solid #10b981",
              padding: "1.25rem",
              borderRadius: "8px",
              textDecoration: "none",
              color: "inherit",
              display: "block",
            }}
          >
            <h3 style={{ margin: 0, color: "#10b981" }}>
              ✅ Optimized
            </h3>
            <p style={{ margin: "0.5rem 0 0 0", fontSize: "14px" }}>
              See optimization techniques in action
            </p>
          </Link>
        </div>
      </div>

      {/* Topics Grid */}
      <div style={{ marginBottom: "2rem" }}>
        <h2>📚 Topics Covered:</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
            gap: "1rem",
            marginTop: "1rem",
          }}
        >
          {[
            {
              icon: "🧠",
              title: "useMemo & useCallback",
              desc: "Memoize expensive calculations and callbacks",
            },
            {
              icon: "📝",
              title: "React.memo",
              desc: "Prevent unnecessary child re-renders",
            },
            {
              icon: "📜",
              title: "List Virtualization",
              desc: "Render only visible items with react-window",
            },
            {
              icon: "⏱️",
              title: "Debouncing",
              desc: "Reduce frequent operations like search",
            },
            {
              icon: "🎯",
              title: "Context Optimization",
              desc: "Split contexts to prevent cascading re-renders",
            },
            {
              icon: "⚡",
              title: "Concurrent Features",
              desc: "useTransition & useDeferredValue",
            },
            {
              icon: "🖼️",
              title: "Image Optimization",
              desc: "next/image with lazy loading & blur placeholder",
            },
            {
              icon: "🔑",
              title: "Proper Keys",
              desc: "Stable keys to prevent state loss",
            },
          ].map((topic, i) => (
            <div
              key={i}
              style={{
                background: "#fff",
                border: "1px solid #e5e7eb",
                padding: "1rem",
                borderRadius: "8px",
              }}
            >
              <div style={{ fontSize: "24px", marginBottom: "8px" }}>
                {topic.icon}
              </div>
              <div style={{ fontWeight: "600", marginBottom: "4px" }}>
                {topic.title}
              </div>
              <div style={{ fontSize: "13px", color: "#6b7280" }}>
                {topic.desc}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Pro Tips */}
      <div
        style={{
          background: "#fef3c7",
          padding: "1rem 1.5rem",
          borderRadius: "8px",
          marginBottom: "1.5rem",
        }}
      >
        <h3 style={{ margin: "0 0 0.75rem 0" }}>💡 Pro Tips:</h3>
        <ul style={{ margin: 0, paddingLeft: "1.25rem" }}>
          <li>Open browser DevTools Console (F12) to see render logs</li>
          <li>Install React DevTools extension to profile component renders</li>
          <li>Use the Side-by-Side Comparison page for the best demo experience</li>
          <li>Watch the FPS monitor in the top-right corner during interactions</li>
        </ul>
      </div>

      {/* Quick Links */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "1rem",
        }}
      >
        <Link
          href="/before/demos"
          style={{
            padding: "1rem",
            background: "#fef2f2",
            borderRadius: "8px",
            textDecoration: "none",
            color: "#991b1b",
            textAlign: "center",
            fontWeight: "500",
          }}
        >
          ❌ All Unoptimized Demos
        </Link>
        <Link
          href="/after/demos"
          style={{
            padding: "1rem",
            background: "#d1fae5",
            borderRadius: "8px",
            textDecoration: "none",
            color: "#065f46",
            textAlign: "center",
            fontWeight: "500",
          }}
        >
          ✅ All Optimized Demos
        </Link>
        <a
          href="https://react.dev/learn/render-and-commit"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "1rem",
            background: "#e0e7ff",
            borderRadius: "8px",
            textDecoration: "none",
            color: "#3730a3",
            textAlign: "center",
            fontWeight: "500",
          }}
        >
          📖 React Docs
        </a>
        <a
          href="https://nextjs.org/docs/app/building-your-application/optimizing"
          target="_blank"
          rel="noopener noreferrer"
          style={{
            padding: "1rem",
            background: "#e0e7ff",
            borderRadius: "8px",
            textDecoration: "none",
            color: "#3730a3",
            textAlign: "center",
            fontWeight: "500",
          }}
        >
          📖 Next.js Docs
        </a>
      </div>
    </main>
  );
}
