import { Button } from '../ui/Button';
import styles from './Header.module.css';

export function Header() {
  return (
    <header className={styles['header-container']}>
      <h1 className={styles['header-title']}>Fansite of Ragnarok Origin Classic Builds</h1>
      <nav className={styles['header-nav']}>
        <Button variant="secondary" className={styles['header-link']} to="/">Explore Builds</Button>
        <Button variant="secondary" className={styles['header-link']} to="/create">Publish Your Builds</Button>
      </nav>
    </header>
  );
}
