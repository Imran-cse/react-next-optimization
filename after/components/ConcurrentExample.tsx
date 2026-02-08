"use client";

import { useDeferredValue, useMemo, useRef, useState } from "react";
import { badges, colors, containers, inputs, layout, text } from "../../shared/styles";

// ============================================
// EXPENSIVE FILTERING (intentionally slow)
// ============================================
function filterItems(filter: string) {
  const items = [];
  for (let i = 0; i < 20000; i++) {
    const text = `Product ${i + 1} - Premium quality item with detailed description`;
    if (!filter || text.toLowerCase().includes(filter.toLowerCase())) {
      items.push({ id: i, text });
    }
  }

  // Artificial delay to make difference visible
  const start = Date.now();
  while (Date.now() - start < 20) {}

  return items;
}

// ============================================
// COMPONENT
// ============================================
export function ConcurrentExample() {
  const [input, setInput] = useState("");
  const renderCount = useRef(0);
  const computeCount = useRef(0);

  renderCount.current++;

  // ✅ SOLUTION: useDeferredValue creates a "lagging" copy
  // Input updates immediately, deferredInput updates when React has time
  const deferredInput = useDeferredValue(input);
  const isStale = input !== deferredInput;

  // ✅ Expensive operation uses DEFERRED value
  // React can skip intermediate computations when typing fast
  const items = useMemo(() => {
    computeCount.current++;
    return filterItems(deferredInput);
  }, [deferredInput]);

  console.log(
    `✅ Render #${renderCount.current} | Compute #${computeCount.current} - filtering for: "${deferredInput}"`
  );

  return (
    <div style={containers.after}>
      <h3>✅ With useDeferredValue</h3>
      <p style={text.subtitle}>
        Type quickly — input updates instantly, expensive list update is deferred
      </p>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)} // ✅ Immediate update!
        placeholder="Type to filter 20,000 items..."
        style={inputs.text("after")}
      />

      <div style={layout.flexCenter}>
        <span><strong>Input:</strong> "{input}"</span>
        <span style={{ color: isStale ? colors.accent.yellow : colors.after.primary }}>
          <strong>Deferred:</strong> "{deferredInput}"{isStale && " ⏳"}
        </span>
        <span style={badges.primary("after")}>
          Renders: {renderCount.current} | Computes: {computeCount.current}
        </span>
      </div>

      <div
        style={{
          ...containers.list("after"),
          background: isStale ? colors.accent.yellowBg : colors.after.bg,
          opacity: isStale ? 0.8 : 1,
          transition: "all 0.15s",
        }}
      >
        <p style={{ margin: "0 0 8px 0", fontSize: 13 }}>
          Found {items.length.toLocaleString()} items
        </p>
        {items.slice(0, 30).map((item) => (
          <div key={item.id} style={{ padding: "2px 0", fontSize: 12 }}>
            {item.text}
          </div>
        ))}
      </div>

      <div style={text.hint("after")}>
        💡 Compare "Computes" count with before — useDeferredValue skips intermediate renders!
      </div>
    </div>
  );
}
