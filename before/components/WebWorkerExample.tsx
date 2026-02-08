"use client";

import { useRef, useState } from "react";
import { badges, buttons, containers, layout, text } from "../../shared/styles";

// ============================================
// EXPENSIVE COMPUTATION (runs on main thread)
// ============================================
function calculatePrimes(limit: number): number[] {
  const primes: number[] = [];

  for (let num = 2; num <= limit; num++) {
    let isPrime = true;
    for (let i = 2; i <= Math.sqrt(num); i++) {
      if (num % i === 0) {
        isPrime = false;
        break;
      }
    }
    if (isPrime) primes.push(num);
  }

  return primes;
}

// ============================================
// COMPONENT
// ============================================
export function WebWorkerExample() {
  const [result, setResult] = useState<number[]>([]);
  const [duration, setDuration] = useState<number | null>(null);
  const [counter, setCounter] = useState(0);
  const computeCount = useRef(0);

  // ❌ PROBLEM: This runs on the main thread and BLOCKS the UI
  const handleCalculate = () => {
    computeCount.current++;

    const startTime = performance.now();
    const primes = calculatePrimes(Number.MAX_SAFE_INTEGER); // ❌ Blocks main thread!
    const elapsed = Math.round(performance.now() - startTime);

    setResult(primes);
    setDuration(elapsed);

    console.log(
      `🔴 Main thread BLOCKED for ${elapsed}ms - computed ${primes.length} primes`,
    );
  };

  return (
    <div style={containers.before}>
      <h3>❌ Without Web Worker (Main Thread)</h3>
      <p style={text.subtitle}>
        Click "Calculate" then quickly try to increment the counter — UI is
        frozen!
      </p>

      <div style={layout.flexRow}>
        <button onClick={handleCalculate} style={buttons.primary("before")}>
          Calculate Primes (to MAX_SAFE_INTEGER)
        </button>

        <button
          onClick={() => setCounter((c) => c + 1)}
          style={buttons.secondary}
        >
          Test UI: {counter}
        </button>
      </div>

      <div style={layout.flexCenter}>
        <span style={badges.primary("before")}>
          Runs: {computeCount.current}
        </span>
        {duration !== null && (
          <span style={badges.timing("before")}>
            ⏱️ Blocked UI for {duration}ms
          </span>
        )}
      </div>

      {result.length > 0 && (
        <div style={containers.result("before")}>
          <p style={{ margin: 0 }}>
            ✓ Found {result.length.toLocaleString()} prime numbers
          </p>
          <p style={{ margin: "4px 0 0 0", fontSize: 11, color: "#666" }}>
            First few: {result.slice(0, 10).join(", ")}...
          </p>
        </div>
      )}

      <div style={text.hint("before")}>
        ⚠️ Main thread is blocked — button clicks queue up until complete!
      </div>
    </div>
  );
}
