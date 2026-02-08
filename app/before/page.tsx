"use client";

import Link from "next/link";
import { ProductList } from "../../before/components/ProductList";
import products from "../../before/data-products.json";
import { PerformanceMonitor } from "../../shared/components/PerformanceMonitor";

export default function BeforePage() {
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
          ✅ View Optimized →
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
          More Demos
        </Link>
      </nav>

      <h1>❌ Unoptimized Product List</h1>

      <div
        style={{
          background: "#fef3c7",
          padding: "1rem",
          borderRadius: "8px",
          marginBottom: "1rem",
        }}
      >
        <p style={{ margin: 0, marginBottom: "8px" }}>
          ⚠️ <strong>Warning:</strong> Rendering {products.length.toLocaleString()} items without virtualization!
        </p>
        <p style={{ margin: 0, fontSize: "14px", color: "#92400e" }}>
          This may cause your browser to slow down. All items are in the DOM at once.
        </p>
      </div>

      <div
        style={{
          background: "#fef2f2",
          padding: "12px",
          borderRadius: "8px",
          marginBottom: "1rem",
          fontSize: "14px",
        }}
      >
        <strong>Problems demonstrated:</strong>
        <ul style={{ margin: "8px 0 0 0", paddingLeft: "20px" }}>
          <li>❌ All 10,000 items rendered in DOM (huge memory usage)</li>
          <li>❌ No React.memo - items re-render unnecessarily</li>
          <li>❌ Slow scrolling and interaction</li>
          <li>❌ Long initial render time (2-3 seconds)</li>
        </ul>
      </div>

      <ProductList products={products} />
    </main>
  );
}
