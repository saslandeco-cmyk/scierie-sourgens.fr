import Link from "next/link";
import { prisma } from "@/lib/prisma";
import { ADMIN_BASE_PATH } from "@/lib/auth";
import CategoryTree from "./CategoryTree";
import s from "../../admin.module.css";

export const dynamic = "force-dynamic";

export default async function CategoriesPage() {
  const categories = await prisma.category.findMany({
    where: { parentId: null },
    orderBy: { position: "asc" },
    include: {
      children: {
        orderBy: { position: "asc" },
        include: { products: { orderBy: { position: "asc" }, select: { id: true, name: true } } },
      },
      products: { orderBy: { position: "asc" }, select: { id: true, name: true } },
    },
  });

  const tree = categories.map((category) => ({
    id: category.id,
    name: category.name,
    products: category.products,
    children: category.children.map((sub) => ({
      id: sub.id,
      name: sub.name,
      products: sub.products,
    })),
  }));

  return (
    <div>
      <div className={s.pageHeader}>
        <h1>Catégories</h1>
        <Link href={`${ADMIN_BASE_PATH}/categories/new`} className={s.button}>
          Nouvelle catégorie
        </Link>
      </div>

      <p className={s.empty}>Glissez-déposez une catégorie (⠿) pour changer son ordre d'affichage sur le site.</p>

      {tree.length === 0 ? (
        <p className={s.empty}>Aucune catégorie pour le moment.</p>
      ) : (
        <CategoryTree categories={tree} basePath={ADMIN_BASE_PATH} />
      )}
    </div>
  );
}
