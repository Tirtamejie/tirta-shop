import React from "react";
import { Package } from "lucide-react";
import type { Route } from "./+types/products";
import { Header } from "~/components/header";
import { Footer } from "~/components/footer";
import { ProductCard } from "~/components/product-card";
import { products } from "~/data/products";
import styles from "./products.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Produk - Tirta Shop" },
    {
      name: "description",
      content:
        "Jelajahi katalog lengkap produk Tirta Shop. Botol air, dispenser, filter air, dan produk berkualitas lainnya.",
    },
  ];
}

export default function Products() {
  const [selectedCategory, setSelectedCategory] = React.useState<string>("all");

  const categories = ["all", ...Array.from(new Set(products.map((p) => p.category)))];

  const filteredProducts =
    selectedCategory === "all" ? products : products.filter((p) => p.category === selectedCategory);

  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Katalog Produk</h1>
          <p className={styles.subtitle}>
            Temukan produk berkualitas tinggi untuk kebutuhan air minum sehat Anda. Semua harga dalam Rupiah (IDR).
          </p>
        </div>

        <div className={styles.filters}>
          {categories.map((category) => (
            <button
              key={category}
              className={`${styles.filterButton} ${selectedCategory === category ? styles.active : ""}`}
              onClick={() => setSelectedCategory(category)}
            >
              {category === "all" ? "Semua Produk" : category}
            </button>
          ))}
        </div>

        {filteredProducts.length > 0 ? (
          <div className={styles.productsGrid}>
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className={styles.empty}>
            <Package className={styles.emptyIcon} />
            <h2 className={styles.emptyTitle}>Tidak ada produk</h2>
            <p className={styles.emptyText}>Tidak ada produk dalam kategori ini saat ini.</p>
          </div>
        )}
      </main>

      <Footer />
    </div>
  );
}
