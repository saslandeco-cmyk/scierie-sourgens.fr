"use client";

import { useState } from "react";
import Link from "next/link";
import { reorderProducts } from "../products/actions";
import s from "../../admin.module.css";

type ProductNode = { id: string; name: string };

type Props = {
  products: ProductNode[];
  basePath: string;
};

export default function CategoryProductList({ products: initialProducts, basePath }: Props) {
  const [products, setProducts] = useState(initialProducts);
  const [dragIndex, setDragIndex] = useState<number | null>(null);
  const [overIndex, setOverIndex] = useState<number | null>(null);

  function move(from: number, to: number) {
    if (from === to || from < 0 || to < 0 || to >= products.length) return;
    setProducts((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      reorderProducts(next.map((p) => p.id)).catch(() => {});
      return next;
    });
  }

  if (products.length === 0) {
    return <p className={s.empty}>Aucun produit dans cette catégorie.</p>;
  }

  return (
    <ul className={s.treeChildren}>
      {products.map((product, i) => (
        <li
          key={product.id}
          draggable
          onDragStart={() => setDragIndex(i)}
          onDragOver={(e) => {
            e.preventDefault();
            if (dragIndex !== null && overIndex !== i) setOverIndex(i);
          }}
          onDrop={(e) => {
            e.preventDefault();
            if (dragIndex !== null) move(dragIndex, i);
            setDragIndex(null);
            setOverIndex(null);
          }}
          onDragEnd={() => {
            setDragIndex(null);
            setOverIndex(null);
          }}
          className={[
            s.treeItem,
            dragIndex === i ? s.treeItemDragging : "",
            overIndex === i && dragIndex !== i ? s.treeItemDragOver : "",
          ]
            .filter(Boolean)
            .join(" ")}
        >
          <span className={s.reorderGroup}>
            <span className={s.dragHandle} aria-label="Glisser pour réordonner" title="Glisser pour réordonner">
              ⠿
            </span>
            {product.name}
          </span>
          <span className={s.treeActions}>
            <Link href={`${basePath}/products/${product.id}/edit`} className={`${s.button} ${s.buttonSecondary}`}>
              Modifier
            </Link>
          </span>
        </li>
      ))}
    </ul>
  );
}
