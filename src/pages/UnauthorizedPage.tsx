import { useNavigate } from 'react-router-dom';
import styles from './UnauthorizedPage.module.css';

/**
 * Unauthorized page displayed when user tries to access a route
 * they don't have permission for
 */
const UnauthorizedPage = () => {
  const navigate = useNavigate();

  const handleGoBack = () => {
    navigate(-1);
  };

  const handleGoHome = () => {
    navigate('/dashboard');
  };

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <div className={styles.icon}>🔒</div>
        <h1 className={styles.title}>Access Denied</h1>
        <p className={styles.message}>
          You don't have permission to access this page.
        </p>
        <p className={styles.submessage}>
          Please contact your administrator if you believe this is an error.
        </p>
        
        <div className={styles.actions}>
          <button 
            onClick={handleGoBack}
            className={styles.backButton}
          >
            Go Back
          </button>
          <button 
            onClick={handleGoHome}
            className={styles.homeButton}
          >
            Go to Dashboard
          </button>
        </div>
      </div>
    </div>
  );
};

export default UnauthorizedPage;
