import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { LoginForm } from '../components/auth/LoginForm';
import styles from './LoginPage.module.css';

export const LoginPage = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();
  
  // Redirect to dashboard if already authenticated
  useEffect(() => {
    if (isAuthenticated) {
      navigate('/dashboard', { replace: true });
    }
  }, [isAuthenticated, navigate]);
  
  return (
    <div className={styles.container}>
      <div className={styles.loginCard}>
        <div className={styles.header}>
          <h1 className={styles.title}>Welcome Back</h1>
          <p className={styles.subtitle}>Sign in to your account to continue</p>
        </div>
        
        <LoginForm />
        
        <div className={styles.footer}>
          <p className={styles.hint}>Demo Credentials:</p>
          <ul className={styles.credentialsList}>
            <li><strong>Superadmin:</strong> superadmin / super123</li>
            <li><strong>Company:</strong> company / company123</li>
            <li><strong>Manager:</strong> manager / manager123</li>
            <li><strong>Employee:</strong> employee / employee123</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
