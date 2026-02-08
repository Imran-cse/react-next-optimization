"use client";

import { Profiler, ProfilerOnRenderCallback, useRef, useState } from "react";
import { buttons, containers, inputs, layout, text, colors } from "../../shared/styles";

// ============================================
// EXPENSIVE LIST (no memoization)
// ============================================
function ExpensiveList({ count }: { count: number }) {
  // ❌ PROBLEM: Re-renders even when props haven't changed
  console.log(`🔴 ExpensiveList render (${count} items)`);

  const items = Array.from({ length: count }, (_, i) => {
    let sum = 0;
    for (let j = 0; j < 1000; j++) sum += Math.random();
    return { id: i, value: `Item ${i + 1}`, sum };
  });

  return (
    <div style={containers.result("before")}>
      {items.slice(0, 20).map((item) => (
        <div key={item.id} style={{ padding: "4px 0", fontSize: 12 }}>
          {item.value}
        </div>
      ))}
    </div>
  );
}

// ============================================
// COMPONENT
// ============================================
export function ProfilerExample() {
  const [count, setCount] = useState(100);
  const [otherState, setOtherState] = useState(0);
  const renderCountRef = useRef(0);
  const [lastRenderTime, setLastRenderTime] = useState(0);

  const onRender: ProfilerOnRenderCallback = (
    id,
    phase,
    actualDuration,
    baseDuration
  ) => {
    renderCountRef.current++;
    setLastRenderTime(actualDuration);

    console.log(`🔴 Profiler [${phase}]:`, {
      renderTime: `${actualDuration.toFixed(2)}ms`,
      baseTime: `${baseDuration.toFixed(2)}ms`,
    });
  };

  return (
    <div style={containers.before}>
      <h3>❌ Without memo (Profiler shows wasted renders)</h3>
      <p style={text.subtitle}>
        Component re-renders even when its props haven't changed!
      </p>

      <div style={{ marginBottom: 12 }}>
        <label style={text.label}>Item Count: {count}</label>
        <input
          type="range"
          min="50"
          max="500"
          step="50"
          value={count}
          onChange={(e) => setCount(Number(e.target.value))}
          style={inputs.range}
        />
      </div>

      {/* Button that triggers unrelated state change */}
      <button
        onClick={() => setOtherState((s) => s + 1)}
        style={buttons.primary("before")}
      >
        Update Unrelated State ({otherState})
      </button>
      <p style={{ fontSize: 11, color: colors.before.primary, marginTop: 4 }}>
        ↑ This shouldn't re-render the list, but it does!
      </p>

      {/* Performance Metrics */}
      <div style={containers.metrics("before")}>
        <div style={{ fontSize: 13, fontWeight: 600, marginBottom: 6 }}>
          📊 Profiler Metrics
        </div>
        <div style={layout.flexCenter}>
          <span><strong>Total Renders:</strong> {renderCountRef.current}</span>
          <span><strong>Last Render:</strong> {lastRenderTime.toFixed(2)}ms</span>
        </div>
      </div>

      <Profiler id="expensive-list" onRender={onRender}>
        <ExpensiveList count={count} />
      </Profiler>

      <div style={text.hint("before")}>
        ⚠️ Without memo, the list re-renders on ANY parent state change!
      </div>
    </div>
  );
}
