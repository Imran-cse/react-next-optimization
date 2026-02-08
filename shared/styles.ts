import { CSSProperties } from "react";

// ============================================
// SHARED STYLES FOR DEMO COMPONENTS
// ============================================

// Color palette
export const colors = {
  // Before (unoptimized) - Red theme
  before: {
    primary: "#ef4444",
    secondary: "#991b1b",
    bg: "#fef2f2",
    bgLight: "#fee2e2",
    border: "#fecaca",
  },
  // After (optimized) - Green theme
  after: {
    primary: "#10b981",
    secondary: "#065f46",
    bg: "#d1fae5",
    bgLight: "#f0fdf4",
    border: "#a7f3d0",
  },
  // Neutral
  neutral: {
    text: "#374151",
    textLight: "#6b7280",
    bg: "#f3f4f6",
    white: "#ffffff",
  },
  // Accent
  accent: {
    blue: "#3b82f6",
    purple: "#6366f1",
    yellow: "#f59e0b",
    yellowBg: "#fef3c7",
  },
};

// ============================================
// CONTAINER STYLES
// ============================================

export const containers = {
  before: {
    padding: 20,
    border: `2px solid ${colors.before.primary}`,
    margin: 10,
    borderRadius: 8,
  } as CSSProperties,

  after: {
    padding: 20,
    border: `2px solid ${colors.after.primary}`,
    margin: 10,
    borderRadius: 8,
  } as CSSProperties,

  result: (variant: "before" | "after"): CSSProperties => ({
    background: variant === "before" ? colors.before.bg : colors.after.bg,
    padding: 10,
    borderRadius: 6,
    fontSize: 13,
  }),

  metrics: (variant: "before" | "after"): CSSProperties => ({
    background: variant === "before" ? colors.before.bg : colors.after.bgLight,
    padding: 10,
    borderRadius: 6,
    marginBottom: 12,
    border: `1px solid ${variant === "before" ? colors.before.border : colors.after.border}`,
  }),

  list: (variant: "before" | "after"): CSSProperties => ({
    maxHeight: 180,
    overflow: "auto",
    background: variant === "before" ? colors.before.bg : colors.after.bg,
    padding: 10,
    borderRadius: 6,
  }),
};

// ============================================
// INPUT STYLES
// ============================================

export const inputs = {
  text: (variant: "before" | "after"): CSSProperties => ({
    padding: "10px 12px",
    width: "94%",
    fontSize: 16,
    border: `2px solid ${variant === "before" ? colors.before.primary : colors.after.primary}`,
    borderRadius: 6,
    marginBottom: 12,
  }),

  range: {
    width: "100%",
  } as CSSProperties,
};

// ============================================
// BUTTON STYLES
// ============================================

export const buttons = {
  primary: (variant: "before" | "after", disabled = false): CSSProperties => ({
    padding: "10px 20px",
    background: disabled
      ? "#9ca3af"
      : variant === "before"
        ? colors.before.primary
        : colors.after.primary,
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: disabled ? "not-allowed" : "pointer",
    fontSize: 14,
    fontWeight: 500,
  }),

  secondary: {
    padding: "10px 20px",
    background: colors.accent.purple,
    color: "white",
    border: "none",
    borderRadius: 6,
    cursor: "pointer",
    fontSize: 14,
    fontWeight: 500,
  } as CSSProperties,
};

// ============================================
// BADGE STYLES
// ============================================

export const badges = {
  primary: (variant: "before" | "after"): CSSProperties => ({
    background: variant === "before" ? colors.before.primary : colors.after.primary,
    color: "white",
    padding: "2px 10px",
    borderRadius: 12,
    fontSize: 12,
  }),

  info: {
    background: colors.accent.blue,
    color: "white",
    padding: "2px 10px",
    borderRadius: 12,
    fontSize: 12,
  } as CSSProperties,

  warning: {
    background: colors.accent.yellow,
    color: "#92400e",
    padding: "2px 10px",
    borderRadius: 12,
    fontSize: 12,
    border: "1px solid #fde68a",
  } as CSSProperties,

  timing: (variant: "before" | "after"): CSSProperties => ({
    background: variant === "before" ? colors.before.bg : colors.after.bgLight,
    color: variant === "before" ? colors.before.secondary : colors.after.secondary,
    padding: "2px 10px",
    borderRadius: 12,
    fontSize: 12,
    border: `1px solid ${variant === "before" ? colors.before.border : colors.after.border}`,
  }),
};

// ============================================
// TEXT STYLES
// ============================================

export const text = {
  title: {
    margin: 0,
    marginBottom: "0.5rem",
  } as CSSProperties,

  subtitle: {
    fontSize: 12,
    color: colors.neutral.textLight,
    marginBottom: 12,
  } as CSSProperties,

  hint: (variant: "before" | "after"): CSSProperties => ({
    marginTop: 12,
    fontSize: 12,
    color: variant === "before" ? colors.before.secondary : colors.after.secondary,
  }),

  label: {
    fontSize: 13,
    fontWeight: 500,
    marginBottom: 4,
    display: "block",
  } as CSSProperties,
};

// ============================================
// LAYOUT STYLES
// ============================================

export const layout = {
  flexRow: {
    display: "flex",
    gap: 12,
    marginBottom: 12,
    flexWrap: "wrap",
  } as CSSProperties,

  flexCenter: {
    display: "flex",
    gap: 12,
    alignItems: "center",
    marginBottom: 12,
    fontSize: 13,
    flexWrap: "wrap",
  } as CSSProperties,
};

// ============================================
// PRODUCT ITEM STYLES
// ============================================

export const productItem = {
  before: {
    border: `1px solid ${colors.before.border}`,
    background: colors.before.bg,
    margin: 5,
    padding: 10,
    borderRadius: 6,
  } as CSSProperties,

  after: {
    border: `1px solid ${colors.after.border}`,
    background: colors.after.bg,
    margin: 5,
    padding: 10,
    borderRadius: 6,
  } as CSSProperties,
};
