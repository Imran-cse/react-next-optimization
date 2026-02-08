"use client";

import { memo, useEffect, useRef, useState } from "react";
import { badges, buttons, colors, containers, layout, text } from "../../shared/styles";

// ============================================
// TYPES
// ============================================
interface Item {
  id: string;
  text: string;
  createdAt: number;
}

// ============================================
// LIST ITEM (memoized, tracks renders)
// ============================================
const ListItem = memo(function ListItem({ item }: { item: Item }) {
  const renderCount = useRef(0);
  renderCount.current++;

  useEffect(() => {
    console.log(
      `✅ ListItem "${item.text}" rendered (render #${renderCount.current})`
    );
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: 12,
        background: colors.after.bg,
        borderRadius: 8,
        marginBottom: 8,
        border: `1px solid ${colors.after.border}`,
      }}
    >
      <span style={badges.primary("after")}>{renderCount.current}x</span>
      <input
        type="text"
        placeholder="Type here..."
        style={{ padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 4, flex: 1 }}
      />
      <span style={{ color: colors.neutral.textLight, fontSize: 13 }}>{item.text}</span>
    </div>
  );
});

// ============================================
// COMPONENT
// ============================================
export function KeyExample() {
  const [items, setItems] = useState<Item[]>([
    { id: "stable-1", text: "First item", createdAt: Date.now() },
    { id: "stable-2", text: "Second item", createdAt: Date.now() },
    { id: "stable-3", text: "Third item", createdAt: Date.now() },
  ]);

  const addItem = () => {
    const newItem: Item = {
      id: `stable-${Date.now()}`, // ✅ Stable unique ID
      text: `Item ${items.length + 1}`,
      createdAt: Date.now(),
    };
    setItems([newItem, ...items]); // Add to beginning
  };

  const removeFirst = () => setItems(items.slice(1));

  return (
    <div style={containers.after}>
      <h3>✅ Proper Keys (Stable IDs)</h3>
      <p style={text.subtitle}>
        Using <code>key={"{item.id}"}</code> preserves state and prevents remounts
      </p>

      <div style={layout.flexRow}>
        <button onClick={addItem} style={buttons.primary("after")}>
          Add Item to Start
        </button>
        <button
          onClick={removeFirst}
          style={{ ...buttons.secondary, background: "#9ca3af" }}
          disabled={items.length === 0}
        >
          Remove First
        </button>
      </div>

      <p style={{ fontSize: 12, color: colors.after.primary, marginBottom: 8 }}>
        👆 Type in any input, then add an item. Input values stay with their items!
      </p>

      <div>
        {/* ✅ GOOD: Using stable unique ID as key */}
        {items.map((item) => (
          <ListItem key={item.id} item={item} />
        ))}
      </div>

      <div style={containers.result("after")}>
        <strong>Benefits of stable keys:</strong>
        <ul style={{ margin: "8px 0 0 0", paddingLeft: 20 }}>
          <li>✅ Input values stay with their items</li>
          <li>✅ Components don't remount on reorder</li>
          <li>✅ State is preserved correctly</li>
        </ul>
      </div>
    </div>
  );
}
