"use client";

import { useState } from "react";
import Link from "next/link";
import { deleteCategory, reorderCategories } from "./actions";
import ConfirmButton from "../ConfirmButton";
import s from "../../admin.module.css";

type CategoryNode = {
  id: string;
  name: string;
  productsCount: number;
  children: { id: string; name: string; productsCount: number }[];
};

type Props = {
  categories: CategoryNode[];
  basePath: string;
};

export default function CategoryTree({ categories: initialCategories, basePath }: Props) {
  const [categories, setCategories] = useState(initialCategories);
  const [dragRoot, setDragRoot] = useState<number | null>(null);
  const [overRoot, setOverRoot] = useState<number | null>(null);
  const [dragChild, setDragChild] = useState<{ parentIndex: number; index: number } | null>(null);
  const [overChild, setOverChild] = useState<{ parentIndex: number; index: number } | null>(null);

  function moveRoot(from: number, to: number) {
    if (from === to || from < 0 || to < 0 || to >= categories.length) return;
    setCategories((prev) => {
      const next = [...prev];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      reorderCategories(next.map((c) => c.id)).catch(() => {});
      return next;
    });
  }

  function moveChild(parentIndex: number, from: number, to: number) {
    setCategories((prev) => {
      const parent = prev[parentIndex];
      if (!parent || to < 0 || to >= parent.children.length) return prev;
      const children = [...parent.children];
      const [moved] = children.splice(from, 1);
      children.splice(to, 0, moved);
      reorderCategories(children.map((c) => c.id)).catch(() => {});
      const next = [...prev];
      next[parentIndex] = { ...parent, children };
      return next;
    });
  }

  return (
    <ul className={s.tree}>
      {categories.map((category, i) => (
        <li
          key={category.id}
          draggable
          onDragStart={() => setDragRoot(i)}
          onDragOver={(e) => {
            e.preventDefault();
            if (dragRoot !== null && overRoot !== i) setOverRoot(i);
          }}
          onDrop={(e) => {
            e.preventDefault();
            if (dragRoot !== null) moveRoot(dragRoot, i);
            setDragRoot(null);
            setOverRoot(null);
          }}
          onDragEnd={() => {
            setDragRoot(null);
            setOverRoot(null);
          }}
          className={[dragRoot === i ? s.treeItemDragging : "", overRoot === i && dragRoot !== i ? s.treeItemDragOver : ""]
            .filter(Boolean)
            .join(" ")}
        >
          <div className={s.treeItem}>
            <span className={s.reorderGroup}>
              <span className={s.dragHandle} aria-label="Glisser pour réordonner" title="Glisser pour réordonner">
                ⠿
              </span>
              {category.name} ({category.productsCount} produit(s))
            </span>
            <span className={s.treeActions}>
              <Link
                href={`${basePath}/categories/new?parentId=${category.id}`}
                className={`${s.button} ${s.buttonSecondary}`}
              >
                + Sous-catégorie
              </Link>
              <Link href={`${basePath}/categories/${category.id}/edit`} className={`${s.button} ${s.buttonSecondary}`}>
                Modifier
              </Link>
              <form action={deleteCategory.bind(null, category.id)}>
                <ConfirmButton
                  className={`${s.button} ${s.buttonDanger}`}
                  confirmText={`Supprimer définitivement la catégorie « ${category.name} » ? Cette action est irréversible.`}
                >
                  Supprimer
                </ConfirmButton>
              </form>
            </span>
          </div>

          {category.children.length > 0 && (
            <details className={s.accordion}>
              <summary>Sous-catégories ({category.children.length})</summary>
              <ul className={s.treeChildren}>
                {category.children.map((sub, j) => (
                  <li
                    key={sub.id}
                    draggable
                    onDragStart={() => setDragChild({ parentIndex: i, index: j })}
                    onDragOver={(e) => {
                      e.preventDefault();
                      if (dragChild && dragChild.parentIndex === i && !(overChild?.parentIndex === i && overChild.index === j)) {
                        setOverChild({ parentIndex: i, index: j });
                      }
                    }}
                    onDrop={(e) => {
                      e.preventDefault();
                      if (dragChild && dragChild.parentIndex === i) moveChild(i, dragChild.index, j);
                      setDragChild(null);
                      setOverChild(null);
                    }}
                    onDragEnd={() => {
                      setDragChild(null);
                      setOverChild(null);
                    }}
                    className={[
                      s.treeItem,
                      dragChild?.parentIndex === i && dragChild.index === j ? s.treeItemDragging : "",
                      overChild?.parentIndex === i &&
                      overChild.index === j &&
                      !(dragChild?.parentIndex === i && dragChild.index === j)
                        ? s.treeItemDragOver
                        : "",
                    ]
                      .filter(Boolean)
                      .join(" ")}
                  >
                    <span className={s.reorderGroup}>
                      <span className={s.dragHandle} aria-label="Glisser pour réordonner" title="Glisser pour réordonner">
                        ⠿
                      </span>
                      {sub.name} ({sub.productsCount} produit(s))
                    </span>
                    <span className={s.treeActions}>
                      <Link href={`${basePath}/categories/${sub.id}/edit`} className={`${s.button} ${s.buttonSecondary}`}>
                        Modifier
                      </Link>
                      <form action={deleteCategory.bind(null, sub.id)}>
                        <ConfirmButton
                          className={`${s.button} ${s.buttonDanger}`}
                          confirmText={`Supprimer définitivement la sous-catégorie « ${sub.name} » ? Cette action est irréversible.`}
                        >
                          Supprimer
                        </ConfirmButton>
                      </form>
                    </span>
                  </li>
                ))}
              </ul>
            </details>
          )}
        </li>
      ))}
    </ul>
  );
}
