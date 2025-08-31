import React from "react";
import { Link } from "react-router-dom";
import styles from "./Navbar.module.css";

function Navbar() {
  return (
    <nav className={styles.navbar}>
      <div className={styles.logo}>PizatoCine</div>
      <div className={styles.navLinks}>
        <Link to="/" className={styles.navLink}>Início</Link>
        <Link to="/filmes" className={styles.navLink}>Filmes</Link>
        <Link to="/contato" className={styles.navLink}>Contato</Link>
      </div>
    </nav>
  );
}

export default Navbar;
