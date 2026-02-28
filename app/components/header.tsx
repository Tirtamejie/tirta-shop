import { Link, NavLink } from "react-router";
import { ShoppingCart, Menu, Droplet } from "lucide-react";
import styles from "./header.module.css";

interface HeaderProps {
  /**
   * Number of items in the shopping cart
   * @important
   * @format integer
   * @min 0
   */
  cartItemCount?: number;
  className?: string;
}

export function Header({ cartItemCount = 0, className }: HeaderProps) {
  return (
    <header className={`${styles.header} ${className || ""}`}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          <Droplet className={styles.logoIcon} />
          <span>Tirta Shop</span>
        </Link>

        <nav className={styles.nav}>
          <ul className={styles.navLinks}>
            <li>
              <NavLink to="/" end className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                Beranda
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/products"
                className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}
              >
                Produk
              </NavLink>
            </li>
            <li>
              <NavLink to="/contact" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                Hubungi Kami
              </NavLink>
            </li>
            <li>
              <NavLink to="/terms" className={({ isActive }) => `${styles.navLink} ${isActive ? styles.active : ""}`}>
                Syarat & Ketentuan
              </NavLink>
            </li>
          </ul>

          <button className={styles.cartButton} aria-label="Shopping cart">
            <ShoppingCart className={styles.cartIcon} />
            {cartItemCount > 0 && <span className={styles.cartBadge}>{cartItemCount}</span>}
          </button>
        </nav>

        <button className={styles.mobileMenuButton} aria-label="Menu">
          <Menu className={styles.menuIcon} />
        </button>
      </div>
    </header>
  );
}
