import { useState } from 'react';
import { Outlet } from 'react-router-dom';
import { Header } from './Header';
import { Sidebar } from './Sidebar';
import styles from './Dashboard.module.css';

/**
 * Dashboard layout component
 * Provides the main layout structure with header, sidebar, and content area
 */
export const Dashboard = () => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  const toggleSidebar = () => {
    setIsSidebarOpen(prev => !prev);
  };

  const closeSidebar = () => {
    setIsSidebarOpen(false);
  };

  return (
    <div className={styles.dashboardLayout}>
      <Header onMenuToggle={toggleSidebar} />
      
      <div className={styles.mainContainer}>
        <Sidebar isOpen={isSidebarOpen} onClose={closeSidebar} />
        
        {/* Mobile overlay */}
        {isSidebarOpen && (
          <div 
            className={styles.overlay} 
            onClick={closeSidebar}
            aria-hidden="true"
          />
        )}
        
        <main className={styles.content}>
          <Outlet />
        </main>
      </div>
    </div>
  );
};
