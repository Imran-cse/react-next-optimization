"use client";

import { useMemo, useState } from "react";
import { buttons, containers, text } from "../../shared/styles";

// ============================================
// COMPONENT
// ============================================
export function ExpensiveComponent() {
  const [count, setCount] = useState(0);

  // ✅ SOLUTION: useMemo caches the result - only recalculates when dependencies change
  const expensiveValue = useMemo(() => {
    console.log("✅ Expensive calculation running (memoized)...");
    let result = 0;
    for (let i = 0; i < 1000000; i++) {
      result += i;
    }
    return result;
  }, []); // Empty deps = runs only once

  return (
    <div style={containers.after}>
      <h3>✅ With useMemo</h3>
      <p style={text.subtitle}>
        Expensive calculation runs only once and is cached
      </p>

      <p>Expensive Value: {expensiveValue.toLocaleString()}</p>
      <p>Count: {count}</p>

      <button
        onClick={() => setCount(count + 1)}
        style={buttons.primary("after")}
      >
        Increment Count
      </button>

      <div style={text.hint("after")}>
        👆 Click the button — calculation runs only once! Check console.
      </div>
    </div>
  );
}
