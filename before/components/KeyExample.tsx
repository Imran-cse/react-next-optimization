"use client";

import { useEffect, useRef, useState } from "react";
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
// LIST ITEM (tracks renders)
// ============================================
function ListItem({ item, index }: { item: Item; index: number }) {
  const renderCount = useRef(0);
  renderCount.current++;

  useEffect(() => {
    console.log(
      `🔴 ListItem "${item.text}" mounted/remounted (render #${renderCount.current})`
    );
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: 12,
        padding: 12,
        background: colors.before.bg,
        borderRadius: 8,
        marginBottom: 8,
        border: `1px solid ${colors.before.border}`,
      }}
    >
      <span style={badges.primary("before")}>{renderCount.current}x</span>
      <input
        type="text"
        placeholder="Type here..."
        style={{ padding: "6px 10px", border: "1px solid #d1d5db", borderRadius: 4, flex: 1 }}
      />
      <span style={{ color: colors.neutral.textLight, fontSize: 13 }}>{item.text}</span>
    </div>
  );
}

// ============================================
// COMPONENT
// ============================================
export function KeyExample() {
  const [items, setItems] = useState<Item[]>([
    { id: "1", text: "First item", createdAt: Date.now() },
    { id: "2", text: "Second item", createdAt: Date.now() },
    { id: "3", text: "Third item", createdAt: Date.now() },
  ]);

  const addItem = () => {
    const newItem: Item = {
      id: Math.random().toString(36).substr(2, 9),
      text: `Item ${items.length + 1}`,
      createdAt: Date.now(),
    };
    setItems([newItem, ...items]); // Add to beginning
  };

  const removeFirst = () => setItems(items.slice(1));

  return (
    <div style={containers.before}>
      <h3>❌ Bad Keys (Using Index)</h3>
      <p style={text.subtitle}>
        Using <code>key={"{index}"}</code> causes state loss and unnecessary remounts
      </p>

      <div style={layout.flexRow}>
        <button onClick={addItem} style={buttons.primary("before")}>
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

      <p style={{ fontSize: 12, color: colors.before.primary, marginBottom: 8 }}>
        👆 Type in any input, then add an item. Watch the input values shift!
      </p>

      <div>
        {/* ❌ BAD: Using index as key */}
        {items.map((item, index) => (
          <ListItem key={index} item={item} index={index} />
        ))}
      </div>

      <div style={containers.result("before")}>
        <strong>Problems with index keys:</strong>
        <ul style={{ margin: "8px 0 0 0", paddingLeft: 20 }}>
          <li>❌ Input values don't follow their items</li>
          <li>❌ Components remount on reorder</li>
          <li>❌ State gets associated with wrong items</li>
        </ul>
      </div>
    </div>
  );
}
