"use client";

import { ReactNode, createContext, memo, useContext, useState } from "react";
import { buttons, containers, text } from "../../shared/styles";

// ============================================
// SPLIT CONTEXTS (each component subscribes to what it needs)
// ============================================
interface ThemeContextType {
  theme: string;
  setTheme: (theme: string) => void;
}

interface CountContextType {
  count: number;
  setCount: (count: number) => void;
}

const ThemeContext = createContext<ThemeContextType | null>(null);
const CountContext = createContext<CountContextType | null>(null);

function ThemeProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light");
  console.log("✅ ThemeProvider render");
  return (
    <ThemeContext.Provider value={{ theme, setTheme }}>
      {children}
    </ThemeContext.Provider>
  );
}

function CountProvider({ children }: { children: ReactNode }) {
  const [count, setCount] = useState(0);
  console.log("✅ CountProvider render");
  return (
    <CountContext.Provider value={{ count, setCount }}>
      {children}
    </CountContext.Provider>
  );
}

// ============================================
// MEMOIZED CHILD COMPONENTS
// ============================================
const ThemedButton = memo(function ThemedButton() {
  const context = useContext(ThemeContext);
  // ✅ Only re-renders on theme change
  console.log("✅ ThemedButton render (only on theme change)");

  return (
    <button
      onClick={() =>
        context?.setTheme(context.theme === "light" ? "dark" : "light")
      }
      style={buttons.primary("after")}
    >
      Theme: {context?.theme}
    </button>
  );
});

const Counter = memo(function Counter() {
  const context = useContext(CountContext);
  // ✅ Only re-renders on count change
  console.log("✅ Counter render (only on count change)");

  return (
    <button onClick={() => context?.setCount((context?.count || 0) + 1)} style={buttons.secondary}>
      Count: {context?.count}
    </button>
  );
});

// ============================================
// MAIN COMPONENT
// ============================================
export function ContextExample() {
  return (
    <ThemeProvider>
      <CountProvider>
        <div style={containers.after}>
          <h3>✅ Split Contexts + Memo</h3>
          <p style={text.subtitle}>
            Each component only re-renders when its specific context changes
          </p>

          <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
            <ThemedButton />
            <Counter />
          </div>

          <div style={text.hint("after")}>
            💡 Click either button — only the relevant component re-renders!
          </div>
        </div>
      </CountProvider>
    </ThemeProvider>
  );
}
