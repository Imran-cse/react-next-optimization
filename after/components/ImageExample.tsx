"use client";

import Image from "next/image";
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

// Blur placeholder
const BLUR_DATA_URL =
  "data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wBDAAYEBQYFBAYGBQYHBwYIChAKCgkJChQODwwQFxQYGBcUFhYaHSUfGhsjHBYWICwgIyYnKSopGR8tMC0oMCUoKSj/2wBDAQcHBwoIChMKChMoGhYaKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCgoKCj/wAARCAAIAAoDASIAAhEBAxEB/8QAFgABAQEAAAAAAAAAAAAAAAAAAAUH/8QAIhAAAQMDBAMBAAAAAAAAAAAAAQIDBAAFEQYSITETQVEU/8QAFQEBAQAAAAAAAAAAAAAAAAAAAAX/xAAZEQACAwEAAAAAAAAAAAAAAAABAgADESH/2gAMAwEAAhEDEEA/AJdzuzVtt02ewtbyGGVOlCzyrhJ45+Vl1Hebrqe7tzbtKU+8pCUBRSkDhI44A/a/aKnJkjS2H//Z";

// ============================================
// COMPONENT
// ============================================
export function ImageExample() {
  const [loaded, setLoaded] = useState<Record<number, boolean>>({});

  return (
    <div style={containers.after}>
      <h3>✅ Optimized Images (next/image)</h3>
      <p style={text.subtitle}>
        Using Next.js <code>&lt;Image&gt;</code> — blur placeholder, lazy loading, responsive
      </p>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(150px, 1fr))",
          gap: 12,
        }}
      >
        {IMAGES.map((src, index) => (
          <div
            key={index}
            style={{
              position: "relative",
              aspectRatio: "4/3",
              borderRadius: 8,
              overflow: "hidden",
            }}
          >
            {/* ✅ Optimized with blur placeholder and lazy loading */}
            <Image
              src={src}
              alt={`Optimized image ${index + 1}`}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              style={{ objectFit: "cover" }}
              placeholder="blur"
              blurDataURL={BLUR_DATA_URL}
              priority={index < 2}
              onLoad={() => {
                console.log(`✅ Image ${index + 1} loaded (optimized)`);
                setLoaded((prev) => ({ ...prev, [index]: true }));
              }}
            />
            <div
              style={{
                position: "absolute",
                bottom: 8,
                left: 8,
                background: `rgba(16, 185, 129, 0.9)`,
                color: "#fff",
                padding: "2px 8px",
                borderRadius: 4,
                fontSize: 10,
              }}
            >
              {index < 2 ? "Priority" : "Lazy loaded"}
            </div>
          </div>
        ))}
      </div>

      <div style={containers.result("after")}>
        <strong>Optimizations:</strong>
        <ul style={{ margin: "8px 0 0 0", paddingLeft: 20 }}>
          <li>✅ Automatic WebP/AVIF</li>
          <li>✅ Blur placeholder (no CLS)</li>
          <li>✅ Responsive sizing</li>
          <li>✅ Lazy loading (first 2 priority)</li>
        </ul>
      </div>
    </div>
  );
}
