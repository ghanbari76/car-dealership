// Root layout wrapper: header, main container, and footer.
// Used in pages/_app.js to wrap every page.

import Link from "next/link";
import styles from "./Layout.module.css";

function Layout({ children }) {
  return (
    <>
      {/* Site header with link back to homepage */}
      <header className={styles.header}>
        <Link href="/">
          <h2>DELFANCAR</h2>
          <p>Choose and Buy your car</p>
        </Link>
      </header>

      {/* Main content area: renders the active page */}
      <div className={styles.container}>{children}</div>

      {/* Site footer with external link */}
      <footer className={styles.footer}>
        <a
          href="https://google.com"
          target="_blank"
          rel="noopener noreferrer" // Security: prevent tabnabbing
        >
          Car dealership
        </a>{" "}
        Store | DelfanCar project &copy;
      </footer>
    </>
  );
}

export default Layout;
