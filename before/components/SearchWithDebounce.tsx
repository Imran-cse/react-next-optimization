"use client";

import { useState } from "react";
import { badges, containers, inputs, text, colors } from "../../shared/styles";

// ============================================
// COMPONENT
// ============================================
export function SearchWithDebounce() {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [searchCount, setSearchCount] = useState(0);

  // ❌ PROBLEM: Search fires on EVERY keystroke
  const handleSearch = (value: string) => {
    setSearchCount((prev) => prev + 1);
    console.log("🔴 Searching for:", value);
    // Simulate API call
    setResults(
      value ? [`Result 1 for "${value}"`, `Result 2 for "${value}"`] : []
    );
  };

  return (
    <div style={containers.before}>
      <h3>❌ Without Debounce</h3>
      <p style={text.subtitle}>
        Search count: <strong>{searchCount}</strong> (fires on EVERY keystroke!)
      </p>

      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          handleSearch(e.target.value); // ❌ Fires on every keystroke
        }}
        placeholder="Type to search..."
        style={inputs.text("before")}
      />

      <div style={{ marginTop: 10 }}>
        {results.map((r, i) => (
          <div
            key={i}
            style={{ padding: 5, background: colors.neutral.bg, marginBottom: 4 }}
          >
            {r}
          </div>
        ))}
      </div>

      <div style={text.hint("before")}>
        ⚠️ Type "react" = 5 API calls instead of 1!
      </div>
    </div>
  );
}
