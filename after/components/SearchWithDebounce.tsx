"use client";

import { useCallback, useState } from "react";
import { badges, containers, inputs, text, colors } from "../../shared/styles";

// ============================================
// DEBOUNCE UTILITY
// ============================================
function debounce<T extends (...args: any[]) => void>(
  func: T,
  delay: number
): (...args: Parameters<T>) => void {
  let timeoutId: NodeJS.Timeout;
  return (...args: Parameters<T>) => {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => func(...args), delay);
  };
}

// ============================================
// COMPONENT
// ============================================
export function SearchWithDebounce() {
  const [query, setQuery] = useState("");
  const [debouncedQuery, setDebouncedQuery] = useState("");
  const [results, setResults] = useState<string[]>([]);
  const [searchCount, setSearchCount] = useState(0);

  const performSearch = (value: string) => {
    setSearchCount((prev) => prev + 1);
    console.log("✅ Searching for:", value);
    setResults(
      value ? [`Result 1 for "${value}"`, `Result 2 for "${value}"`] : []
    );
  };

  // ✅ SOLUTION: useCallback + debounce
  // Search only fires 500ms after user stops typing
  const debouncedSearch = useCallback(
    debounce((value: string) => {
      setDebouncedQuery(value);
      performSearch(value);
    }, 500),
    []
  );

  return (
    <div style={containers.after}>
      <h3>✅ With Debounce (500ms)</h3>
      <p style={text.subtitle}>
        Search count: <strong>{searchCount}</strong> (only fires after you stop
        typing!)
      </p>

      <input
        type="text"
        value={query}
        onChange={(e) => {
          setQuery(e.target.value);
          debouncedSearch(e.target.value); // ✅ Debounced
        }}
        placeholder="Type to search..."
        style={inputs.text("after")}
      />

      <p style={{ fontSize: 12, color: colors.neutral.textLight, margin: "0 0 10px 0" }}>
        Searching for: "{debouncedQuery || "..."}"
      </p>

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

      <div style={text.hint("after")}>
        💡 Type "react" = only 1 API call!
      </div>
    </div>
  );
}
