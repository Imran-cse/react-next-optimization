# 🏗️ Project Architecture

This document explains how the project is structured and how components connect to routes.

## 📊 Architecture Diagram

```
┌─────────────────────────────────────────────────────────────────┐
│                         ROUTES (App Router)                      │
│                          app/ directory                          │
└─────────────────────────────────────────────────────────────────┘
                                 │
                    ┌────────────┴────────────┐
                    │                         │
        ┌───────────▼───────────┐ ┌──────────▼──────────┐
        │   app/before/         │ │   app/after/        │
        │   ├── page.tsx        │ │   ├── page.tsx      │
        │   └── demos/          │ │   └── demos/        │
        │       └── page.tsx    │ │       └── page.tsx  │
        └───────────┬───────────┘ └──────────┬──────────┘
                    │                        │
                    │ imports                │ imports
                    │                        │
        ┌───────────▼───────────┐ ┌──────────▼──────────┐
        │   before/components/  │ │   after/components/ │
        │   ❌ Unoptimized      │ │   ✅ Optimized      │
        └───────────────────────┘ └─────────────────────┘
```

## 🗺️ Route → Component Mapping

### Route: `/before` (Unoptimized Product List)

**File:** `app/before/page.tsx`

```tsx
import { ProductList } from "../../before/components/ProductList";
import products from "../../before/data-products.json";
```

**Uses:**

- `before/components/ProductList.tsx` (no virtualization)
- `before/components/ProductItem.tsx` (no memo)
- `before/data-products.json` (10,000 items)

---

### Route: `/before/demos` (Unoptimized Demos)

**File:** `app/before/demos/page.tsx`

```tsx
import { ExpensiveComponent } from "../../../before/components/ExpensiveComponent";
import { SearchWithDebounce } from "../../../before/components/SearchWithDebounce";
import { ContextExample } from "../../../before/components/ContextExample";
import { ConcurrentExample } from "../../../before/components/ConcurrentExample";
```

**Uses:**

- `before/components/ExpensiveComponent.tsx` (no useMemo)
- `before/components/SearchWithDebounce.tsx` (no debouncing)
- `before/components/ContextExample.tsx` (single context)
- `before/components/ConcurrentExample.tsx` (blocking)

---

### Route: `/after` (Optimized Product List)

**File:** `app/after/page.tsx`

```tsx
import { ProductList } from "../../after/components/ProductList";
import products from "../../after/data-products.json";
const ChartDynamic = dynamic(
  () => import("../../after/components/ChartDynamic")
);
```

**Uses:**

- `after/components/ProductList.tsx` (with react-window)
- `after/components/ProductItem.tsx` (with React.memo)
- `after/components/ChartDynamic.tsx` (lazy loaded)
- `after/data-products.json` (10,000 items)

---

### Route: `/after/demos` (Optimized Demos)

**File:** `app/after/demos/page.tsx`

```tsx
import { ExpensiveComponent } from "../../../after/components/ExpensiveComponent";
import { SearchWithDebounce } from "../../../after/components/SearchWithDebounce";
import { ContextExample } from "../../../after/components/ContextExample";
import { ConcurrentExample } from "../../../after/components/ConcurrentExample";
```

**Uses:**

- `after/components/ExpensiveComponent.tsx` (with useMemo)
- `after/components/SearchWithDebounce.tsx` (with debouncing)
- `after/components/ContextExample.tsx` (split contexts)
- `after/components/ConcurrentExample.tsx` (with useTransition)

---

## 🎯 Key Principles

### 1. Separation of Concerns

- **`app/`** - Defines routes and layouts (Next.js App Router)
- **`before/` & `after/`** - Contains reusable React components
- **Routes import components**, not the other way around

### 2. Side-by-Side Comparison

- **`before/`** - Demonstrates problems (unoptimized)
- **`after/`** - Demonstrates solutions (optimized)
- Each folder is self-contained with components + data

### 3. Clean Import Paths

```tsx
// From app/before/page.tsx
import { ProductList } from "../../before/components/ProductList";

// From app/before/demos/page.tsx
import { ExpensiveComponent } from "../../../before/components/ExpensiveComponent";

// From app/after/page.tsx
import { ProductList } from "../../after/components/ProductList";

// From app/after/demos/page.tsx
import { ExpensiveComponent } from "../../../after/components/ExpensiveComponent";
```

### 4. No Unused Files ✅

- ❌ No unused `pages/` directories
- ❌ No duplicate routing systems
- ✅ Clean, single App Router structure

---

## 📂 Directory Responsibilities

| Directory                   | Purpose                         | Used By               |
| --------------------------- | ------------------------------- | --------------------- |
| `app/`                      | Next.js 14 App Router (routes)  | Browser URLs          |
| `before/components/`        | Unoptimized React components    | `app/before/` pages   |
| `after/components/`         | Optimized React components      | `app/after/` pages    |
| `before/data-products.json` | Test data for unoptimized demos | `app/before/page.tsx` |
| `after/data-products.json`  | Test data for optimized demos   | `app/after/page.tsx`  |

---

## 🚀 How It All Works

1. **User visits** `http://localhost:3000/before`
2. **Next.js loads** `app/before/page.tsx`
3. **Page imports** components from `before/components/`
4. **Components render** with unoptimized code
5. **User can compare** by visiting `/after` route
6. **After route uses** components from `after/components/`
7. **Same functionality**, different performance!

---

## ✅ Verification Checklist

- [x] All routes working (`/`, `/before`, `/after`, `/before/demos`, `/after/demos`)
- [x] No TypeScript errors
- [x] All imports resolve correctly
- [x] Components properly linked to routes
- [x] No unused `pages/` directories
- [x] Clean separation between routes and components
- [x] Documentation updated

---

**Your project is now properly structured with Next.js 14 App Router! 🎉**
