"use client";

import { useState } from "react";
import { buttons, containers, text } from "../../shared/styles";

// ============================================
// COMPONENT
// ============================================
export function ExpensiveComponent() {
  const [count, setCount] = useState(0);

  // ❌ PROBLEM: This expensive calculation runs on EVERY render
  const expensiveValue = (() => {
    console.log("🔴 Expensive calculation running...");
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result;
  })();

  return (
    <div style={containers.before}>
      <h3>❌ Without useMemo</h3>
      <p style={text.subtitle}>
        Expensive calculation runs on every render, even when count changes
      </p>

      <p>Expensive Value: {expensiveValue.toLocaleString()}</p>
      <p>Count: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        style={buttons.primary("before")}
      >
        Increment Count
      </button>

      <div style={text.hint("before")}>
        👆 Click the button — calculation runs every time! Check console.
      </div>
    </div>
  );
}
