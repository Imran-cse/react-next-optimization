"use client";

import { productItem } from "../../shared/styles";

// ============================================
// TYPES
// ============================================
export interface ProductItemProps {
  id: number;
  name: string;
  price: number;
}

// ============================================
// COMPONENT (no memoization)
// ============================================
export function ProductItem({ id, name, price }: ProductItemProps) {
  // ❌ PROBLEM: Will re-render even if props haven't changed
  console.log(`🔴 ProductItem render: ${id}`);

  return (
    <div style={productItem.before}>
      <h4 style={{ margin: "0 0 4px 0" }}>{name}</h4>
      <p style={{ margin: 0, color: "#666" }}>Price: ${price}</p>
    </div>
  );
}
