import { Package } from "lucide-react";
import type { Product } from "~/data/products";
import { formatIDR } from "~/data/products";
import styles from "./product-card.module.css";

interface ProductCardProps {
  /**
   * Product data to display
   * @important
   */
  product: Product;
  className?: string;
}

export function ProductCard({ product, className }: ProductCardProps) {
  return (
    <article className={`${styles.card} ${className || ""}`}>
      <div className={styles.imageContainer}>
        <img src={product.image} alt={product.name} className={styles.image} />
        {product.featured && <span className={styles.badge}>Unggulan</span>}
      </div>

      <div className={styles.content}>
        <span className={styles.category}>{product.category}</span>
        <h3 className={styles.title}>{product.name}</h3>
        <p className={styles.description}>{product.description}</p>

        <div className={styles.footer}>
          <div>
            <div className={styles.price}>{formatIDR(product.price)}</div>
            <div className={styles.stock}>
              <Package className={styles.stockIcon} />
              <span>Stok: {product.stock}</span>
            </div>
          </div>
          <button className={styles.button}>Beli</button>
        </div>
      </div>
    </article>
  );
}
