"use client";

import { useState } from "react";
import { containers, text, colors } from "../../shared/styles";

// ============================================
// IMAGE URLS
// ============================================
const IMAGES = [
  "https://picsum.photos/seed/react1/800/600",
  "https://picsum.photos/seed/react2/800/600",
  "https://picsum.photos/seed/react3/800/600",
  "https://picsum.photos/seed/react4/800/600",
  "https://picsum.photos/seed/react5/800/600",
  "https://picsum.photos/seed/react6/800/600",
];

// ============================================
// COMPONENT
// ============================================
export function ImageExample() {
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  return (
    <div style={containers.before}>
      <h3>❌ Unoptimized Images</h3>
      <p style={text.subtitle}>
        Using regular <code>&lt;img&gt;</code> tags — no optimization, no lazy loading
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 12,
        }}
      >
        {IMAGES.map((src, index) => (
          <div key={index} style={{ position: "relative" }}>
            {/* ❌ No placeholder, causes layout shift */}
            <img
              src={src}
              alt={`Unoptimized image ${index + 1}`}
              width={200}
              height={150}
              style={{
                width: "100%",
                height: "auto",
                borderRadius: 8,
                opacity: loaded[index] ? 1 : 0.5,
                transition: "opacity 0.3s",
              }}
              onLoad={() => setLoaded((prev) => ({ ...prev, [index]: true }))}
            />
            <div
              style={{
                position: "absolute",
                bottom: 8,
                left: 8,
                background: "rgba(0,0,0,0.7)",
                color: "#fff",
                padding: "2px 8px",
                borderRadius: 4,
                fontSize: 10,
              }}
            >
              No optimization
            </div>
          </div>
        ))}
      </div>

      <div style={containers.result("before")}>
        <strong>Problems:</strong>
        <ul style={{ margin: "8px 0 0 0", paddingLeft: 20 }}>
          <li>❌ Full-size images loaded</li>
          <li>❌ No blur placeholder</li>
          <li>❌ Layout shift (CLS issues)</li>
          <li>❌ All images load immediately</li>
        </ul>
      </div>
    </div>
  );
}
