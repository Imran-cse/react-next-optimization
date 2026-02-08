"use client";

import { memo, useState } from "react";
import { buttons, containers, text } from "../../shared/styles";

// ============================================
// CHILD COMPONENTS
// ============================================

// ❌ Child component WITHOUT React.memo
function ChildWithoutMemo({ name, count }: { name: string; count: number }) {
  console.log(`🔴 ChildWithoutMemo (${name}) rendered`);

  return (
    <div
      style={{
        padding: "10px",
        margin: "10px 0",
        backgroundColor: "#ffe6e6",
        borderRadius: "4px",
        border: "1px solid #ff9999",
      }}
    >
      <h4>❌ Without React.memo</h4>
      <p>Name: {name}</p>
      <p>Count: {count}</p>
      <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
        ⚠️ This component re-renders even when its props don't change
      </div>
    </div>
  );
}

// ✅ Child component WITH React.memo
const ChildWithMemo = memo(
  ({ name, count }: { name: string; count: number }) => {
    console.log(`✅ ChildWithMemo (${name}) rendered`);

    return (
      <div
        style={{
          padding: "10px",
          margin: "10px 0",
          backgroundColor: "#e6ffe6",
          borderRadius: "4px",
          border: "1px solid #99ff99",
        }}
      >
        <h4>✅ With React.memo</h4>
        <p>Name: {name}</p>
        <p>Count: {count}</p>
        <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
          ✓ This component only re-renders when its props change
        </div>
      </div>
    );
  },
);

ChildWithMemo.displayName = "ChildWithMemo";

// ✅ Child component with React.memo and custom comparison function
const ChildWithCustomMemo = memo(
  ({ name, count }: { name: string; count: number }) => {
    console.log(`✅ ChildWithCustomMemo (${name}) rendered`);

    return (
      <div
        style={{
          padding: "10px",
          margin: "10px 0",
          backgroundColor: "#e6f3ff",
          borderRadius: "4px",
          border: "1px solid #99ccff",
        }}
      >
        <h4>✅ With React.memo + Custom Comparison</h4>
        <p>Name: {name}</p>
        <p>Count: {count}</p>
        <div style={{ fontSize: "12px", color: "#666", marginTop: "5px" }}>
          ✓ Only re-renders when count is even (custom comparison)
        </div>
      </div>
    );
  },
  // Custom comparison function - only re-render if count changes AND is even
  (prevProps, nextProps) => {
    // Return true to skip re-render, false to re-render
    if (prevProps.name !== nextProps.name) {
      return false; // Re-render if name changes
    }
    if (prevProps.count === nextProps.count) {
      return true; // Skip re-render if count hasn't changed
    }
    // Only re-render when count is even
    return nextProps.count % 2 !== 0; // Skip re-render for odd numbers
  },
);

ChildWithCustomMemo.displayName = "ChildWithCustomMemo";

// ============================================
// PARENT COMPONENT
// ============================================
export function MemoExample() {
  const [parentCount, setParentCount] = useState(0);
  const [childCount, setChildCount] = useState(0);

  console.log("🔵 Parent component rendered");

  return (
    <div style={containers.before}>
      <h3>React.memo Demo</h3>
      <p style={text.subtitle}>
        Understanding React.memo and its dependency on props
      </p>

      <div style={{ marginBottom: "20px" }}>
        <p>Parent Count: {parentCount}</p>
        <button
          onClick={() => setParentCount(parentCount + 1)}
          style={{ ...buttons.primary("before"), marginRight: "10px" }}
        >
          Increment Parent Count
        </button>
        <span style={{ fontSize: "12px", color: "#666" }}>
          (Causes parent re-render, but props stay the same)
        </span>
      </div>

      <div style={{ marginBottom: "20px" }}>
        <p>Child Count: {childCount}</p>
        <button
          onClick={() => setChildCount(childCount + 1)}
          style={buttons.primary("before")}
        >
          Increment Child Count
        </button>
        <span style={{ fontSize: "12px", color: "#666", marginLeft: "10px" }}>
          (Changes props passed to children)
        </span>
      </div>

      <div style={{ display: "grid", gap: "10px" }}>
        <ChildWithoutMemo name="Alice" count={childCount} />
        <ChildWithMemo name="Bob" count={childCount} />
        <ChildWithCustomMemo name="Charlie" count={childCount} />
      </div>

      <div style={text.hint("before")}>
        <strong>Try this:</strong>
        <ol style={{ textAlign: "left", margin: "10px 0" }}>
          <li>Open the browser console</li>
          <li>
            Click "Increment Parent Count" - Only ChildWithoutMemo re-renders
          </li>
          <li>
            Click "Increment Child Count" - All children re-render (props
            changed)
          </li>
          <li>Notice ChildWithCustomMemo only updates on even numbers</li>
        </ol>
      </div>
    </div>
  );
}
