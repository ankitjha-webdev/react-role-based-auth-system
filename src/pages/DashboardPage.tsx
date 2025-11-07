import { useAuth } from '../contexts/AuthContext';
import styles from './DashboardPage.module.css';

/**
 * Main dashboard page component
 * Displays welcome message and user role information
 */
const DashboardPage = () => {
  const { user } = useAuth();

  return (
    <div className={styles.container}>
      <div className={styles.welcomeCard}>
        <h1 className={styles.title}>
          Welcome, {user?.firstName} {user?.lastName}!
        </h1>
        <p className={styles.subtitle}>
          You are logged in as <span className={styles.role}>{user?.role}</span>
        </p>
        <div className={styles.info}>
          <p>Email: {user?.email}</p>
          <p>Username: {user?.username}</p>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
