import { useAuth } from '../../contexts/AuthContext';
import styles from './Header.module.css';

interface HeaderProps {
  onMenuToggle: () => void;
}

/**
 * Header component for the dashboard
 * Displays user information and logout button
 */
export const Header = ({ onMenuToggle }: HeaderProps) => {
  const { user, logout } = useAuth();

  const handleLogout = () => {
    logout();
  };

  return (
    <header className={styles.header}>
      <div className={styles.leftSection}>
        <button 
          className={styles.menuButton}
          onClick={onMenuToggle}
          type="button"
          aria-label="Toggle menu"
        >
          <span className={styles.menuIcon}>☰</span>
        </button>
        
        <div className={styles.logo}>
          Dashboard
        </div>
      </div>
      
      <div className={styles.rightSection}>
        <div className={styles.userInfo}>
          <span className={styles.userName}>
            {user?.firstName} {user?.lastName}
          </span>
          <span className={styles.userRole}>
            {user?.role.replace('ROLE_', '')}
          </span>
        </div>
        
        <button 
          className={styles.logoutButton}
          onClick={handleLogout}
          type="button"
          aria-label="Logout"
        >
          <span>Logout</span>
        </button>
      </div>
    </header>
  );
};
