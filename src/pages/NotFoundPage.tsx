import { Link } from 'react-router-dom';
import styles from './NotFoundPage.module.css';

/**
 * 404 Not Found page component
 * Displays error message and link back to dashboard
 */
const NotFoundPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.errorCode}>404</h1>
        <h2 className={styles.title}>Page Not Found</h2>
        <p className={styles.message}>
          The page you are looking for doesn't exist or has been moved.
        </p>
        <Link to="/dashboard" className={styles.homeLink}>
          Go to Dashboard
        </Link>
      </div>
    </div>
  );
};

export default NotFoundPage;
