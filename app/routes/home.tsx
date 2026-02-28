import { Link } from "react-router";
import { ShoppingBag, Shield, Truck, Award } from "lucide-react";
import type { Route } from "./+types/home";
import { Header } from "~/components/header";
import { Footer } from "~/components/footer";
import { ProductCard } from "~/components/product-card";
import { products } from "~/data/products";
import styles from "./home.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Tirta Shop - Toko Online Produk Air Berkualitas" },
    {
      name: "description",
      content:
        "Belanja produk air berkualitas tinggi di Tirta Shop. Botol air, dispenser, filter air, dan lebih banyak lagi dengan harga terbaik.",
    },
  ];
}

export default function Home() {
  const featuredProducts = products.filter((p) => p.featured);

  return (
    <div className={styles.home}>
      <Header />

      <section className={styles.hero}>
        <div className={styles.heroContainer}>
          <h1 className={styles.heroTitle}>Selamat Datang di Tirta Shop</h1>
          <p className={styles.heroSubtitle}>
            Temukan berbagai produk berkualitas tinggi untuk kebutuhan air minum sehat Anda. Kami menyediakan botol air,
            dispenser, filter, dan banyak lagi dengan harga terbaik.
          </p>
          <Link to="/products" className={styles.heroButton}>
            <ShoppingBag className={styles.buttonIcon} />
            Lihat Semua Produk
          </Link>
        </div>
      </section>

      <section className={styles.featured}>
        <h2 className={styles.sectionTitle}>Produk Unggulan</h2>
        <div className={styles.productsGrid}>
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      <section className={styles.features}>
        <div className={styles.featuresContainer}>
          <h2 className={styles.sectionTitle}>Mengapa Memilih Tirta Shop?</h2>
          <div className={styles.featuresGrid}>
            <div className={styles.featureCard}>
              <Shield className={styles.featureIcon} />
              <h3 className={styles.featureTitle}>Produk Berkualitas</h3>
              <p className={styles.featureText}>
                Semua produk kami telah tersertifikasi dan terjamin kualitasnya untuk kesehatan Anda.
              </p>
            </div>

            <div className={styles.featureCard}>
              <Truck className={styles.featureIcon} />
              <h3 className={styles.featureTitle}>Pengiriman Cepat</h3>
              <p className={styles.featureText}>
                Kami bekerja sama dengan jasa pengiriman terpercaya untuk memastikan produk sampai dengan aman.
              </p>
            </div>

            <div className={styles.featureCard}>
              <Award className={styles.featureIcon} />
              <h3 className={styles.featureTitle}>Garansi Resmi</h3>
              <p className={styles.featureText}>
                Setiap pembelian dilindungi dengan garansi resmi dan kebijakan pengembalian yang jelas.
              </p>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
}
