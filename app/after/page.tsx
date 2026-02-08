"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { ProductList } from "../../after/components/ProductList";
import products from "../../after/data-products.json";
import { PerformanceMonitor } from "../../shared/components/PerformanceMonitor";

const ChartDynamic = dynamic(
  () => import("../../after/components/ChartDynamic"),
  {
    ssr: false,
    loading: () => (
      <div
        style={{
          padding: "40px",
          background: "#f3f4f6",
          borderRadius: "8px",
          textAlign: "center",
          color: "#6b7280",
        }}
      >
        ⏳ Loading chart component...
      </div>
    ),
  }
);

export default function AfterPage() {
  return (
    <main style={{ padding: "2rem" }}>
      <PerformanceMonitor position="top-right" />
      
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
          ❌ View Unoptimized →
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
          More Demos
        </Link>
      </nav>

      <h1>✅ Optimized Product List</h1>

      <div
        style={{
          background: "#d1fae5",
          padding: "1rem",
          borderRadius: "8px",
          marginBottom: "1rem",
        }}
      >
        <p style={{ margin: 0, marginBottom: "8px" }}>
          ✅ <strong>Virtualized:</strong> Only ~10 visible items rendered from {products.length.toLocaleString()} total!
        </p>
        <p style={{ margin: 0, fontSize: "14px", color: "#047857" }}>
          Using react-window for buttery-smooth scrolling with minimal memory usage.
        </p>
      </div>

      <div
        style={{
          background: "#f0fdf4",
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "1rem",
          fontSize: "14px",
        }}
      >
        <strong>Optimizations applied:</strong>
        <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
          <li>✅ react-window virtualization (only visible items in DOM)</li>
          <li>✅ React.memo on ProductItem (prevents unnecessary re-renders)</li>
          <li>✅ 60 FPS smooth scrolling</li>
          <li>✅ Instant initial render (~50-100ms)</li>
        </ul>
      </div>

      <ProductList products={products} />

      <div style={{ marginTop: "2rem" }}>
        <h2>📊 Lazy-Loaded Chart (next/dynamic)</h2>
        <p style={{ color: "#6b7280", fontSize: "14px", marginBottom: "1rem" }}>
          This chart is code-split and loaded only when needed, reducing initial bundle size.
        </p>
        <ChartDynamic />
      </div>
    </main>
  );
}
