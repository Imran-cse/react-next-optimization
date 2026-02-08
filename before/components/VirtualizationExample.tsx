"use client";

import { useState } from "react";
import { badges, colors, containers, inputs, text } from "../../shared/styles";

// ============================================
// DATA GENERATION
// ============================================
const generateItems = (count: number) => {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    title: `Item ${i + 1}`,
    description: `This is a detailed description for item number ${i + 1}. It contains important information.`,
    price: (Math.random() * 100).toFixed(2),
  }));
};

// ============================================
// COMPONENT
// ============================================
export function VirtualizationExample() {
  const [items] = useState(() => generateItems(10000));
  const [searchTerm, setSearchTerm] = useState("");

  // ❌ PROBLEM: All 10,000 items are in the DOM!
  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div style={containers.before}>
      <h3>❌ Without Virtualization</h3>
      <p style={text.subtitle}>
        Rendering ALL {items.length.toLocaleString()} items — slow scrolling & high memory!
      </p>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search items..."
        style={inputs.text("before")}
      />

      <div style={{ fontSize: 13, marginBottom: 12 }}>
        <span style={badges.primary("before")}>
          DOM Nodes: {filteredItems.length.toLocaleString()}
        </span>
      </div>

      <div
        style={{
          height: 300,
          overflow: "auto",
          background: colors.before.bg,
          border: `1px solid ${colors.before.border}`,
          borderRadius: 6,
        }}
      >
        {filteredItems.map((item) => (
          <div
            key={item.id}
            style={{
              padding: 12,
              borderBottom: `1px solid ${colors.before.bgLight}`,
              background: colors.neutral.white,
            }}
          >
            <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
              {item.title}
            </div>
            <div style={{ fontSize: 12, color: colors.neutral.textLight, marginBottom: 4 }}>
              {item.description}
            </div>
            <div style={{ fontSize: 12, fontWeight: 600, color: colors.before.primary }}>
              ${item.price}
            </div>
          </div>
        ))}
      </div>

      <div style={text.hint("before")}>
        ⚠️ All items rendered = sluggish scrolling, high memory usage
      </div>
    </div>
  );
}
