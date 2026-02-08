"use client";

import { createContext, ReactNode, useContext, useState } from "react";
import { buttons, containers, text } from "../../shared/styles";

// ============================================
// SINGLE CONTEXT (causes unnecessary re-renders)
// ============================================
interface AppContextType {
  theme: string;
  count: number;
  setTheme: (theme: string) => void;
  setCount: (count: number) => void;
}

const AppContext = createContext<AppContextType | null>(null);

function AppProvider({ children }: { children: ReactNode }) {
  const [theme, setTheme] = useState("light");
  const [count, setCount] = useState(0);

  console.log("🔴 AppProvider render");

  return (
    <AppContext.Provider value={{ theme, count, setTheme, setCount }}>
      {children}
    </AppContext.Provider>
  );
}

// ============================================
// CHILD COMPONENTS (both re-render on any change)
// ============================================
function ThemedButton() {
  const context = useContext(AppContext);
  console.log("🔴 ThemedButton render");

  return (
    <button
      onClick={() =>
        context?.setTheme(context.theme === "light" ? "dark" : "light")
      }
      style={buttons.primary("before")}
    >
      Theme: {context?.theme}
    </button>
  );
}

function Counter() {
  const context = useContext(AppContext);
  // ❌ PROBLEM: Re-renders even when only theme changes!
  console.log("🔴 Counter render");

  return (
    <button onClick={() => context?.setCount((context?.count || 0) + 1)} style={buttons.secondary}>
      Count: {context?.count}
    </button>
  );
}

// ============================================
// MAIN COMPONENT
// ============================================
export function ContextExample() {
  return (
    <AppProvider>
      <div style={containers.before}>
        <h3>❌ Single Context (Heavy Re-renders)</h3>
        <p style={text.subtitle}>
          Both components re-render when ANY context value changes
        </p>

        <div style={{ display: "flex", gap: 10, marginTop: 10 }}>
          <ThemedButton />
          <Counter />
        </div>

        <div style={text.hint("before")}>
          ⚠️ Click either button and check console — both components re-render!
        </div>
      </div>
    </AppProvider>
  );
}
