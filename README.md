# React & Next.js Optimization Demo

This demo project accompanies the **"Frontend Optimization in React & Next.js"** presentation.

## 🎯 Overview

This project demonstrates common React performance issues and their optimizations through side-by-side comparisons using **Next.js 14 App Router**.

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Visit:

- **http://localhost:3000** - Home page with all demo options
- **http://localhost:3000/compare** - ⭐ Side-by-side comparison (recommended!)
- **http://localhost:3000/before** - Unoptimized product list
- **http://localhost:3000/after** - Optimized product list
- **http://localhost:3000/before/demos** - All unoptimized demos
- **http://localhost:3000/after/demos** - All optimized demos

## 📁 Project Structure

```
react-next-optimization-demo/
├── app/                            # ✨ Next.js 14 App Router
│   ├── layout.tsx                  # Root layout
│   ├── page.tsx                    # Home page (/)
│   ├── compare/
│   │   └── page.tsx                # ⭐ Side-by-side comparison (/compare)
│   ├── before/
│   │   ├── page.tsx                # Unoptimized product list (/before)
│   │   └── demos/
│   │       └── page.tsx            # All unoptimized demos (/before/demos)
│   └── after/
│       ├── page.tsx                # Optimized product list (/after)
│       └── demos/
│           └── page.tsx            # All optimized demos (/after/demos)
│
├── shared/                         # 🔧 Shared Components
│   └── components/
│       ├── PerformanceMonitor.tsx  # Real-time FPS counter
│       └── RenderCounter.tsx       # Component render tracker
│
├── before/                         # ❌ Unoptimized Components & Data
│   ├── components/
│   │   ├── ProductItem.tsx         # No memoization
│   │   ├── ProductList.tsx         # No virtualization
│   │   ├── ExpensiveComponent.tsx  # No useMemo
│   │   ├── SearchWithDebounce.tsx  # No debouncing
│   │   ├── ContextExample.tsx      # Single context
│   │   ├── ConcurrentExample.tsx   # No concurrent features
│   │   ├── KeyExample.tsx          # Bad key patterns (index keys)
│   │   └── ImageExample.tsx        # Unoptimized <img> tags
│   └── data-products.json          # 10,000 product items
│
├── after/                          # ✅ Optimized Components & Data
│   ├── components/
│   │   ├── ProductItem.tsx         # With React.memo()
│   │   ├── ProductList.tsx         # With react-window virtualization
│   │   ├── ChartDynamic.tsx        # Lazy loaded with next/dynamic
│   │   ├── ExpensiveComponent.tsx  # With useMemo()
│   │   ├── SearchWithDebounce.tsx  # With useCallback() + debouncing
│   │   ├── ContextExample.tsx      # Split contexts + memo
│   │   ├── ConcurrentExample.tsx   # With useTransition + useDeferredValue
│   │   ├── KeyExample.tsx          # Stable keys + React.memo
│   │   └── ImageExample.tsx        # next/image with blur placeholder
│   └── data-products.json          # 10,000 product items
│
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 📚 Topics Covered

### 1. **Memoization**

- **Before**: Components re-render unnecessarily
- **After**: `React.memo()`, `useMemo()`, `useCallback()` prevent wasted renders

**Files**: `ProductItem.tsx`, `ExpensiveComponent.tsx`

### 2. **List Virtualization**

- **Before**: Renders all 10,000 products (slow!)
- **After**: `react-window` renders only visible items

**Files**: `ProductList.tsx`

### 3. **Code Splitting & Lazy Loading**

- **Before**: Everything loads upfront
- **After**: `next/dynamic` with `ssr: false` for charts

**Files**: `ChartDynamic.tsx`

### 4. **Debouncing**

- **Before**: Search fires on every keystroke
- **After**: Debounced with `useCallback()` (500ms delay)

**Files**: `SearchWithDebounce.tsx`

### 5. **Context Optimization**

- **Before**: Single context causes unnecessary re-renders
- **After**: Split contexts + `React.memo()` for selective updates

**Files**: `ContextExample.tsx`

### 6. **Concurrent Features (React 18)**

- **Before**: Heavy updates block the UI
- **After**: `useTransition()` + `useDeferredValue()` keep UI responsive

**Files**: `ConcurrentExample.tsx`

### 7. **Proper Key Usage** ⭐ NEW

- **Before**: Using `key={index}` causes state loss on reorder
- **After**: Stable unique IDs preserve component state

**Files**: `KeyExample.tsx`

### 8. **Image Optimization** ⭐ NEW

- **Before**: Regular `<img>` tags with no optimization
- **After**: `next/image` with blur placeholder, lazy loading, responsive sizing

**Files**: `ImageExample.tsx`

## 🔍 How to Compare

### Method 1: Side-by-Side Page (Recommended!)

Visit **http://localhost:3000/compare** to see before/after components side-by-side with:
- Real-time FPS monitor
- Interactive demo selector
- Console log comparison

### Method 2: Separate Pages

1. Open http://localhost:3000/before/demos (unoptimized)
2. Open http://localhost:3000/after/demos (optimized)
3. Interact with both and compare behavior

### Method 3: Console Logs

- Open browser DevTools console
- Watch render logs (🔴 = unoptimized, ✅ = optimized)
- See when components re-render unnecessarily

### Method 4: React DevTools Profiler

1. Install [React DevTools](https://react.dev/learn/react-developer-tools)
2. Open the Profiler tab
3. Start recording
4. Interact with the app
5. Compare render times and flamegraphs

## 📊 Performance Metrics

| Optimization | Before | After | Impact |
|-------------|--------|-------|--------|
| **ProductList** | ~2-3s, all items in DOM | ~50-100ms, ~10 items | 🚀 20-30x faster |
| **ExpensiveComponent** | Runs every render | Runs once (memoized) | 🚀 ∞x faster |
| **Search** | 5 API calls for "react" | 1 API call (debounced) | 🚀 5x fewer |
| **Context** | All consumers re-render | Only affected re-render | 🚀 50% fewer renders |
| **Keys** | State loss on reorder | State preserved | 🚀 Correct behavior |
| **Images** | No optimization | WebP, blur, lazy load | 🚀 Faster LCP |

## 🛠️ Key Dependencies

```json
{
  "react": "^18.2.0",
  "react-dom": "^18.2.0",
  "next": "14.0.0",
  "react-window": "^1.8.7",
  "recharts": "^2.7.2",
  "swr": "^2.1.0"
}
```

## 💡 Best Practices Demonstrated

1. ✅ Use `React.memo()` for expensive child components
2. ✅ Use `useMemo()` for expensive calculations
3. ✅ Use `useCallback()` for callback functions passed as props
4. ✅ Virtualize long lists with `react-window` or `react-virtualized`
5. ✅ Code-split with `next/dynamic` for heavy components
6. ✅ Debounce frequent operations (search, scroll, resize)
7. ✅ Split context providers to prevent unnecessary re-renders
8. ✅ Use React 18 concurrent features for heavy UI updates
9. ✅ Use stable unique keys (not index) for list items
10. ✅ Use `next/image` for automatic image optimization

## 📖 Further Reading

- [React Performance Optimization](https://react.dev/learn/render-and-commit)
- [Next.js Performance](https://nextjs.org/docs/app/building-your-application/optimizing)
- [React 18 Concurrent Features](https://react.dev/blog/2022/03/29/react-v18)
- [react-window Documentation](https://react-window.vercel.app/)
- [Next.js Image Optimization](https://nextjs.org/docs/app/building-your-application/optimizing/images)

## 🎓 Learning Path

1. Start with the `/compare` page - see before/after side-by-side
2. Explore `before/` versions - understand the problems
3. Compare with `after/` versions - see the solutions
4. Read code comments explaining each optimization
5. Use React DevTools Profiler to measure impact
6. Apply these patterns to your own projects!

---

Made with ❤️ for the Frontend Optimization presentation
