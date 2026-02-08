"use client";

import { useRef, useState } from "react";
import { badges, containers, inputs, layout, text } from "../../shared/styles";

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
  computeCount.current++;

  // ❌ PROBLEM: Expensive operation runs on EVERY keystroke
  const items = filterItems(input);

  console.log(
    `🔴 Render #${renderCount.current} | Compute #${computeCount.current} - filtering for: "${input}"`
  );

  return (
    <div style={containers.before}>
      <h3>❌ Without useDeferredValue</h3>
      <p style={text.subtitle}>
        Type quickly and watch the input lag — computation blocks every keystroke
      </p>

      <input
        type="text"
        value={input}
        onChange={(e) => setInput(e.target.value)}
        placeholder="Type to filter 20,000 items..."
        style={inputs.text("before")}
      />

      <div style={layout.flexCenter}>
        <span><strong>Filter:</strong> "{input}"</span>
        <span style={badges.primary("before")}>
          Renders: {renderCount.current} | Computes: {computeCount.current}
        </span>
      </div>

      <div style={containers.list("before")}>
        <p style={{ margin: "0 0 8px 0", fontSize: 13 }}>
          Found {items.length.toLocaleString()} items
        </p>
        {items.slice(0, 30).map((item) => (
          <div key={item.id} style={{ padding: "2px 0", fontSize: 12 }}>
            {item.text}
          </div>
        ))}
      </div>

      <div style={text.hint("before")}>
        💡 Check console for render logs
      </div>
    </div>
  );
}
