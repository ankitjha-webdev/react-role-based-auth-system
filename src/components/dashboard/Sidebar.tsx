import { NavLink } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import { menuConfig } from '../../data/menuConfig';
import type { MenuItem } from '../../types/menu.types';
import styles from './Sidebar.module.css';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

/**
 * Sidebar component for the dashboard
 * Displays navigation menu filtered by user role
 */
export const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const { user } = useAuth();

  // Filter menu items based on user role
  const getFilteredMenuItems = (): MenuItem[] => {
    if (!user) return [];
    
    return menuConfig.items.filter(item => 
      item.roles.includes(user.role)
    );
  };

  const filteredMenuItems = getFilteredMenuItems();

  return (
    <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
      <nav className={styles.nav} aria-label="Main navigation">
        <ul className={styles.menuList} role="list">
          {filteredMenuItems.map(item => (
            <li key={item.id} className={styles.menuItem}>
              <NavLink
                to={item.path}
                className={({ isActive }) => 
                  isActive ? `${styles.menuLink} ${styles.active}` : styles.menuLink
                }
                end={item.path === '/dashboard'}
                onClick={onClose}
              >
                {item.icon && <span className={styles.icon} aria-hidden="true">{item.icon}</span>}
                <span className={styles.label}>{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
};
