"use client";

import { memo } from "react";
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
// COMPONENT (with React.memo)
// ============================================
export const ProductItem = memo(function ProductItem({
  id,
  name,
  price,
}: ProductItemProps) {
  // ✅ SOLUTION: memo prevents re-renders when props haven't changed
  console.log(`✅ ProductItem render: ${id}`);

  return (
    <div style={productItem.after}>
      <h4 style={{ margin: "0 0 4px 0" }}>{name}</h4>
      <p style={{ margin: 0, color: "#666" }}>Price: ${price}</p>
    </div>
  );
});
