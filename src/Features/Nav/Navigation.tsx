import { Link } from 'react-router-dom';
import { BrandNavLink } from './BrandNavLink';

import styles from './Nav.module.css';

export function Navigation() {
  return (
    <nav className={styles.siteNav}>
        <h1 className={styles.logo}>
            <Link to="/">Ține scorul</Link>
        </h1>
        <menu className={styles.mainMenu}>
            <li><BrandNavLink to="/">Acasa</BrandNavLink></li>
            <li><BrandNavLink to="score">Canasta</BrandNavLink></li>
        </menu>

    </nav>
  )
}
