import { Link } from "react-router";
import { Facebook, Instagram, Twitter, Mail } from "lucide-react";
import styles from "./footer.module.css";

interface FooterProps {
  className?: string;
}

export function Footer({ className }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={`${styles.footer} ${className || ""}`}>
      <div className={styles.container}>
        <div className={styles.content}>
          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Tentang Tirta Shop</h3>
            <p className={styles.sectionText}>
              Tirta Shop adalah toko online terpercaya yang menyediakan berbagai produk berkualitas tinggi untuk
              kebutuhan air minum sehat Anda. Kami berkomitmen memberikan pelayanan terbaik.
            </p>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Tautan Cepat</h3>
            <ul className={styles.linkList}>
              <li>
                <Link to="/" className={styles.link}>
                  Beranda
                </Link>
              </li>
              <li>
                <Link to="/products" className={styles.link}>
                  Produk
                </Link>
              </li>
              <li>
                <Link to="/contact" className={styles.link}>
                  Hubungi Kami
                </Link>
              </li>
              <li>
                <Link to="/terms" className={styles.link}>
                  Syarat & Ketentuan
                </Link>
              </li>
            </ul>
          </div>

          <div className={styles.section}>
            <h3 className={styles.sectionTitle}>Hubungi Kami</h3>
            <p className={styles.sectionText}>
              Email: info@tirtashop.com
              <br />
              Telepon: +62 21 1234 5678
              <br />
              Alamat: Jl. Sudirman No. 123, Jakarta
            </p>
            <div className={styles.socialLinks}>
              <a href="https://facebook.com" className={styles.socialLink} aria-label="Facebook">
                <Facebook className={styles.socialIcon} />
              </a>
              <a href="https://instagram.com" className={styles.socialLink} aria-label="Instagram">
                <Instagram className={styles.socialIcon} />
              </a>
              <a href="https://twitter.com" className={styles.socialLink} aria-label="Twitter">
                <Twitter className={styles.socialIcon} />
              </a>
              <a href="mailto:info@tirtashop.com" className={styles.socialLink} aria-label="Email">
                <Mail className={styles.socialIcon} />
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>© {currentYear} Tirta Shop. Semua hak dilindungi undang-undang.</p>
        </div>
      </div>
    </footer>
  );
}
