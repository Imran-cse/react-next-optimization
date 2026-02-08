"use client";

import { ProductItem } from "./ProductItem";
import type { ProductItemProps } from "./ProductItem";

interface ProductListProps {
  products: ProductItemProps[];
}

export function ProductList({ products }: ProductListProps) {
  console.log(
    `🔴 ProductList render - ALL ${products.length} items in DOM!`
  );

  return (
    <div>
      {products.map((p) => (
        <ProductItem key={p.id} {...p} />
      ))}
    </div>
  );
}
