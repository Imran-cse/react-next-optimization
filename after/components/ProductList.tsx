"use client";

import { FixedSizeList as List } from "react-window";
import { ProductItem } from "./ProductItem";
import type { ProductItemProps } from "./ProductItem";

interface ProductListProps {
  products: ProductItemProps[];
}

export function ProductList({ products }: ProductListProps) {
  console.log(
    `✅ ProductList render - only ~5 visible items in DOM (total: ${products.length})`
  );

  return (
    <List
      height={400}
      itemCount={products.length}
      itemSize={80}
      width="100%"
    >
      {({ index, style }) => (
        <div style={style}>
          <ProductItem key={products[index].id} {...products[index]} />
        </div>
      )}
    </List>
  );
}
