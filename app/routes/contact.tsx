import { Mail, Phone, MapPin, Facebook, Instagram, Twitter, MessageCircle } from "lucide-react";
import type { Route } from "./+types/contact";
import { Header } from "~/components/header";
import { Footer } from "~/components/footer";
import styles from "./contact.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Hubungi Kami - Tirta Shop" },
    {
      name: "description",
      content:
        "Hubungi Tirta Shop untuk pertanyaan, dukungan pelanggan, atau informasi lebih lanjut tentang produk kami.",
    },
  ];
}

export default function Contact() {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Hubungi Kami</h1>
          <p className={styles.subtitle}>
            Kami siap membantu Anda! Hubungi kami melalui salah satu saluran di bawah ini untuk pertanyaan, dukungan,
            atau informasi lebih lanjut.
          </p>
        </div>

        <div className={styles.content}>
          <div className={styles.contactCard}>
            <Phone className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>Telepon</h2>
            <div className={styles.cardContent}>
              <div className={styles.contactItem}>
                <Phone className={styles.itemIcon} />
                <div className={styles.itemText}>
                  <a href="tel:+622112345678" className={styles.itemLink}>
                    +62 21 1234 5678
                  </a>
                  <br />
                  Senin - Jumat: 09:00 - 17:00 WIB
                  <br />
                  Sabtu: 09:00 - 14:00 WIB
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactCard}>
            <Mail className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>Email</h2>
            <div className={styles.cardContent}>
              <div className={styles.contactItem}>
                <Mail className={styles.itemIcon} />
                <div className={styles.itemText}>
                  <a href="mailto:info@tirtashop.com" className={styles.itemLink}>
                    info@tirtashop.com
                  </a>
                  <br />
                  Untuk pertanyaan umum
                </div>
              </div>
              <div className={styles.contactItem}>
                <Mail className={styles.itemIcon} />
                <div className={styles.itemText}>
                  <a href="mailto:support@tirtashop.com" className={styles.itemLink}>
                    support@tirtashop.com
                  </a>
                  <br />
                  Untuk dukungan pelanggan
                </div>
              </div>
            </div>
          </div>

          <div className={styles.contactCard}>
            <MapPin className={styles.cardIcon} />
            <h2 className={styles.cardTitle}>Alamat</h2>
            <div className={styles.cardContent}>
              <div className={styles.contactItem}>
                <MapPin className={styles.itemIcon} />
                <div className={styles.itemText}>
                  Jl. Jenderal Sudirman No. 123
                  <br />
                  Jakarta Pusat, DKI Jakarta 10220
                  <br />
                  Indonesia
                </div>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.contactCard} style={{ marginTop: "var(--space-7)" }}>
          <MessageCircle className={styles.cardIcon} />
          <h2 className={styles.cardTitle}>Media Sosial</h2>
          <p className={styles.itemText} style={{ marginBottom: "var(--space-4)" }}>
            Ikuti kami di media sosial untuk update produk terbaru, promosi, dan tips kesehatan.
          </p>
          <div className={styles.socialLinks}>
            <a
              href="https://facebook.com/tirtashop"
              className={styles.socialLink}
              aria-label="Facebook"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Facebook className={styles.socialIcon} />
            </a>
            <a
              href="https://instagram.com/tirtashop"
              className={styles.socialLink}
              aria-label="Instagram"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Instagram className={styles.socialIcon} />
            </a>
            <a
              href="https://twitter.com/tirtashop"
              className={styles.socialLink}
              aria-label="Twitter"
              target="_blank"
              rel="noopener noreferrer"
            >
              <Twitter className={styles.socialIcon} />
            </a>
          </div>
        </div>

        <div className={styles.mapSection}>
          <h2 className={styles.mapTitle}>Lokasi Kami</h2>
          <div className={styles.mapPlaceholder}>Peta lokasi akan ditampilkan di sini</div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
