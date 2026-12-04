import { Link } from 'react-router-dom';
import styles from './Button.module.css';

export function Button({ children, to, variant = 'primary', className, type = 'button', ...props }) {
  const classes = [styles.button, styles[variant], className].filter(Boolean).join(' ');

  if (to !== undefined) {
    return <Link to={to} className={classes} {...props}>{children}</Link>;
  }

  return <button type={type} className={classes} {...props}>{children}</button>;
}
