"use client";

import { useCallback, useRef, useState } from "react";
import { badges, containers, inputs, layout, text, colors } from "../../shared/styles";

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
// VIRTUALIZATION CONFIG
// ============================================
const ITEM_HEIGHT = 90;
const CONTAINER_HEIGHT = 300;
const BUFFER = 5;

// ============================================
// COMPONENT
// ============================================
export function VirtualizationExample() {
  const [items] = useState(() => generateItems(10000));
  const [searchTerm, setSearchTerm] = useState("");
  const [scrollTop, setScrollTop] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredItems = items.filter((item) =>
    item.title.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleScroll = useCallback((e: React.UIEvent<HTMLDivElement>) => {
    setScrollTop(e.currentTarget.scrollTop);
  }, []);

  // ✅ SOLUTION: Calculate which items to render
  const visibleStart = Math.max(0, Math.floor(scrollTop / ITEM_HEIGHT) - BUFFER);
  const visibleEnd = Math.min(
    filteredItems.length,
    Math.ceil((scrollTop + CONTAINER_HEIGHT) / ITEM_HEIGHT) + BUFFER
  );
  const visibleItems = filteredItems.slice(visibleStart, visibleEnd);

  const totalHeight = filteredItems.length * ITEM_HEIGHT;
  const offsetY = visibleStart * ITEM_HEIGHT;

  return (
    <div style={containers.after}>
      <h3>✅ With Virtualization</h3>
      <p style={text.subtitle}>
        Only rendering visible items — smooth scrolling with {items.length.toLocaleString()} items!
      </p>

      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search items..."
        style={inputs.text("after")}
      />

      <div style={{ ...layout.flexCenter, marginBottom: 12 }}>
        <span style={badges.primary("after")}>
          Total: {filteredItems.length.toLocaleString()}
        </span>
        <span style={badges.info}>Rendered: {visibleItems.length}</span>
      </div>

      <div
        ref={scrollRef}
        onScroll={handleScroll}
        style={{
          height: CONTAINER_HEIGHT,
          overflow: "auto",
          background: colors.after.bg,
          border: `1px solid ${colors.after.border}`,
          borderRadius: 6,
          position: "relative",
        }}
      >
        {/* Spacer to maintain scroll height */}
        <div style={{ height: totalHeight, position: "relative" }}>
          {/* Only render visible items */}
          <div style={{ transform: `translateY(${offsetY}px)` }}>
            {visibleItems.map((item) => (
              <div
                key={item.id}
                style={{
                  height: ITEM_HEIGHT,
                  padding: 12,
                  borderBottom: `1px solid ${colors.after.bg}`,
                  background: colors.neutral.white,
                  boxSizing: "border-box",
                }}
              >
                <div style={{ fontSize: 14, fontWeight: 500, marginBottom: 4 }}>
                  {item.title}
                </div>
                <div style={{ fontSize: 12, color: colors.neutral.textLight, marginBottom: 4 }}>
                  {item.description}
                </div>
                <div style={{ fontSize: 12, fontWeight: 600, color: colors.after.primary }}>
                  ${item.price}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div style={text.hint("after")}>
        💡 Only ~{Math.ceil(CONTAINER_HEIGHT / ITEM_HEIGHT) + BUFFER * 2} items rendered — smooth & efficient!
      </div>
    </div>
  );
}
