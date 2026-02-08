"use client";

import { useEffect, useRef, useState } from "react";
import { badges, buttons, containers, layout, text } from "../../shared/styles";

// ============================================
// COMPONENT
// ============================================
export function WebWorkerExample() {
  const [result, setResult] = useState<number[]>([]);
  const [isCalculating, setIsCalculating] = useState(false);
  const [duration, setDuration] = useState<number | null>(null);
  const [counter, setCounter] = useState(0);
  const computeCount = useRef(0);
  const workerRef = useRef<Worker | null>(null);
  const startTimeRef = useRef<number>(0);

  // ✅ SOLUTION: Create Web Worker that runs in separate thread
  useEffect(() => {
    workerRef.current = new Worker(
      new URL("../prime-worker.ts", import.meta.url),
      { type: "module" },
    );

    workerRef.current.onmessage = (e: MessageEvent<number[]>) => {
      const primes = e.data;
      const elapsed = Math.round(performance.now() - startTimeRef.current);

      setResult(primes);
      setDuration(elapsed);
      setIsCalculating(false);

      console.log(
        `✅ Worker completed in ${elapsed}ms - ${primes.length} primes (UI was NOT blocked)`,
      );
    };

    return () => workerRef.current?.terminate();
  }, []);

  // ✅ Offload to Web Worker - DOESN'T BLOCK UI
  const handleCalculate = () => {
    setIsCalculating(true);
    computeCount.current++;
    startTimeRef.current = performance.now();

    workerRef.current?.postMessage(Number.MAX_SAFE_INTEGER);
  };

  return (
    <div style={containers.after}>
      <h3>✅ With Web Worker (Background Thread)</h3>
      <p style={text.subtitle}>
        Click "Calculate" and keep clicking the counter — UI stays responsive!
      </p>

      <div style={layout.flexRow}>
        <button
          onClick={handleCalculate}
          disabled={isCalculating}
          style={buttons.primary("after", isCalculating)}
        >
          {isCalculating
            ? "🔄 Computing..."
            : "Calculate Primes (to MAX_SAFE_INTEGER)"}
        </button>

        <button
          onClick={() => setCounter((c) => c + 1)}
          style={buttons.secondary}
        >
          Test UI: {counter}
        </button>
      </div>

      <div style={layout.flexCenter}>
        <span style={badges.primary("after")}>
          Runs: {computeCount.current}
        </span>
        {duration !== null && (
          <span style={badges.timing("after")}>
            ⏱️ Completed in {duration}ms (UI stayed smooth!)
          </span>
        )}
        {isCalculating && (
          <span style={badges.warning}>⏳ Working in background...</span>
        )}
      </div>

      {result.length > 0 && (
        <div style={containers.result("after")}>
          <p style={{ margin: 0 }}>
            ✓ Found {result.length.toLocaleString()} prime numbers
          </p>
          <p style={{ margin: "4px 0 0 0", fontSize: 11, color: "#666" }}>
            First few: {result.slice(0, 10).join(", ")}...
          </p>
        </div>
      )}

      <div style={text.hint("after")}>
        💡 Computation runs in separate thread — main thread stays free for UI!
      </div>
    </div>
  );
}
