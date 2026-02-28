import { FileText, ShoppingCart, RotateCcw, CreditCard, Shield, AlertCircle } from "lucide-react";
import type { Route } from "./+types/terms";
import { Header } from "~/components/header";
import { Footer } from "~/components/footer";
import styles from "./terms.module.css";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Syarat & Ketentuan - Tirta Shop" },
    {
      name: "description",
      content:
        "Baca syarat dan ketentuan pembelian di Tirta Shop, termasuk kebijakan pengembalian dana dan retur barang.",
    },
  ];
}

export default function Terms() {
  return (
    <div className={styles.page}>
      <Header />

      <main className={styles.container}>
        <div className={styles.header}>
          <h1 className={styles.title}>Syarat & Ketentuan</h1>
          <p className={styles.lastUpdated}>Terakhir diperbarui: Januari 2025</p>
        </div>

        <div className={styles.content}>
          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <FileText className={styles.sectionIcon} />
              Ketentuan Umum
            </h2>
            <div className={styles.sectionContent}>
              <p>
                Selamat datang di Tirta Shop. Dengan mengakses dan menggunakan situs web ini, Anda menyetujui untuk
                terikat oleh syarat dan ketentuan berikut. Harap baca dengan seksama sebelum melakukan pembelian.
              </p>
              <p>
                Tirta Shop berhak untuk mengubah, memodifikasi, atau memperbarui syarat dan ketentuan ini kapan saja
                tanpa pemberitahuan sebelumnya. Penggunaan berkelanjutan dari situs web kami setelah perubahan tersebut
                merupakan penerimaan Anda terhadap syarat dan ketentuan yang telah direvisi.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <ShoppingCart className={styles.sectionIcon} />
              Kebijakan Pembelian
            </h2>
            <div className={styles.sectionContent}>
              <p>
                Semua transaksi di Tirta Shop dilakukan dalam mata uang Rupiah Indonesia (IDR). Harga yang tercantum
                sudah termasuk pajak yang berlaku, kecuali dinyatakan lain.
              </p>
              <div className={styles.highlight}>
                <p>
                  <strong>Penting:</strong> Semua pembayaran harus dilakukan dalam IDR (Indonesian Rupiah). Kami tidak
                  menerima pembayaran dalam mata uang lain.
                </p>
              </div>
              <ul className={styles.list}>
                <li>Harga produk dapat berubah sewaktu-waktu tanpa pemberitahuan sebelumnya</li>
                <li>Ketersediaan stok produk dapat berubah dan akan dikonfirmasi saat pemesanan</li>
                <li>Pesanan akan diproses setelah pembayaran dikonfirmasi</li>
                <li>Kami berhak menolak atau membatalkan pesanan dalam kondisi tertentu</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <CreditCard className={styles.sectionIcon} />
              Metode Pembayaran
            </h2>
            <div className={styles.sectionContent}>
              <p>Tirta Shop menerima berbagai metode pembayaran yang aman dan terpercaya:</p>
              <ul className={styles.list}>
                <li>Transfer Bank (BCA, Mandiri, BNI, BRI)</li>
                <li>E-Wallet (GoPay, OVO, Dana, LinkAja)</li>
                <li>Kartu Kredit/Debit (Visa, Mastercard)</li>
                <li>Virtual Account</li>
                <li>Cicilan 0% (untuk pembelian tertentu)</li>
              </ul>
              <p>
                Semua transaksi pembayaran diproses melalui payment gateway yang aman dan terenkripsi untuk melindungi
                informasi keuangan Anda.
              </p>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <RotateCcw className={styles.sectionIcon} />
              Kebijakan Pengembalian & Retur
            </h2>
            <div className={styles.sectionContent}>
              <p>
                Kami memahami bahwa terkadang produk yang diterima mungkin tidak sesuai harapan. Oleh karena itu, kami
                menyediakan kebijakan pengembalian dan retur yang jelas:
              </p>

              <h3
                style={{ marginTop: "var(--space-4)", marginBottom: "var(--space-2)", fontSize: "var(--font-size-2)" }}
              >
                Syarat Pengembalian Barang:
              </h3>
              <ul className={styles.list}>
                <li>Produk dapat dikembalikan dalam waktu 7 hari sejak diterima</li>
                <li>Produk harus dalam kondisi asli, belum dibuka, dan tidak digunakan</li>
                <li>Kemasan produk harus lengkap dengan label dan segel asli</li>
                <li>Menyertakan bukti pembelian (invoice/nota)</li>
                <li>Produk tidak termasuk dalam kategori yang tidak dapat dikembalikan</li>
              </ul>

              <h3
                style={{ marginTop: "var(--space-4)", marginBottom: "var(--space-2)", fontSize: "var(--font-size-2)" }}
              >
                Produk yang Tidak Dapat Dikembalikan:
              </h3>
              <ul className={styles.list}>
                <li>Produk yang sudah dibuka atau digunakan</li>
                <li>Produk dalam kondisi sale/diskon khusus (kecuali cacat produksi)</li>
                <li>Produk custom atau pesanan khusus</li>
              </ul>

              <h3
                style={{ marginTop: "var(--space-4)", marginBottom: "var(--space-2)", fontSize: "var(--font-size-2)" }}
              >
                Prosedur Pengembalian:
              </h3>
              <ul className={styles.list}>
                <li>Hubungi customer service kami melalui email atau telepon</li>
                <li>Jelaskan alasan pengembalian dan sertakan foto produk</li>
                <li>Tunggu konfirmasi dan instruksi pengiriman dari tim kami</li>
                <li>Kirim produk sesuai instruksi yang diberikan</li>
                <li>Pengembalian dana akan diproses setelah produk diterima dan diverifikasi</li>
              </ul>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <Shield className={styles.sectionIcon} />
              Kebijakan Pengembalian Dana (Refund)
            </h2>
            <div className={styles.sectionContent}>
              <p>Pengembalian dana akan diproses sesuai dengan ketentuan berikut:</p>
              <ul className={styles.list}>
                <li>
                  <strong>Waktu Pemrosesan:</strong> Pengembalian dana akan diproses dalam waktu 5-7 hari kerja setelah
                  produk diterima dan diverifikasi oleh tim kami
                </li>
                <li>
                  <strong>Metode Pengembalian:</strong> Dana akan dikembalikan melalui metode pembayaran yang sama
                  dengan yang digunakan saat pembelian
                </li>
                <li>
                  <strong>Biaya Pengiriman:</strong> Biaya pengiriman awal tidak dapat dikembalikan, kecuali dalam kasus
                  produk cacat atau kesalahan pengiriman dari pihak kami
                </li>
                <li>
                  <strong>Biaya Retur:</strong> Pelanggan menanggung biaya pengiriman retur, kecuali dalam kasus produk
                  cacat atau kesalahan dari pihak kami
                </li>
              </ul>

              <div className={styles.highlight}>
                <p>
                  <strong>Catatan Penting:</strong> Pengembalian dana penuh (100%) hanya berlaku untuk produk yang
                  dikembalikan dalam kondisi sempurna sesuai syarat yang berlaku. Semua pengembalian dana akan diproses
                  dalam mata uang IDR.
                </p>
              </div>
            </div>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>
              <AlertCircle className={styles.sectionIcon} />
              Produk Cacat atau Rusak
            </h2>
            <div className={styles.sectionContent}>
              <p>Jika Anda menerima produk yang cacat atau rusak:</p>
              <ul className={styles.list}>
                <li>Segera hubungi kami dalam waktu 2x24 jam setelah penerimaan</li>
                <li>Sertakan foto/video produk yang menunjukkan kerusakan</li>
                <li>Kami akan mengganti produk atau memberikan pengembalian dana penuh</li>
                <li>Biaya pengiriman retur akan ditanggung oleh Tirta Shop</li>
              </ul>
            </div>
          </section>

          <div className={styles.contactBox}>
            <h3 className={styles.contactTitle}>Butuh Bantuan?</h3>
            <p className={styles.contactText}>
              Jika Anda memiliki pertanyaan tentang syarat dan ketentuan kami, jangan ragu untuk menghubungi tim
              customer service kami.
            </p>
            <p>
              Email:{" "}
              <a href="mailto:support@tirtashop.com" className={styles.contactLink}>
                support@tirtashop.com
              </a>
              <br />
              Telepon:{" "}
              <a href="tel:+622112345678" className={styles.contactLink}>
                +62 21 1234 5678
              </a>
            </p>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}
