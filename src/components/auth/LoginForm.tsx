import { useState } from 'react';
import type { FormEvent } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../contexts/AuthContext';
import type { LoginCredentials } from '../../types/auth.types';
import styles from './LoginForm.module.css';

export const LoginForm = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  
  const { login } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  
  // Get the intended destination from location state, default to dashboard
  const from = (location.state as any)?.from?.pathname || '/dashboard';
  
  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError('');
    
    // Form validation
    if (!username.trim() || !password.trim()) {
      setError('Please enter both username and password');
      return;
    }
    
    // Additional validation
    if (username.trim().length < 3) {
      setError('Username must be at least 3 characters');
      return;
    }
    
    if (password.length < 3) {
      setError('Password must be at least 3 characters');
      return;
    }
    
    setIsLoading(true);
    
    try {
      const credentials: LoginCredentials = { username: username.trim(), password };
      await login(credentials);
      
      // Redirect to intended route or dashboard
      navigate(from, { replace: true });
    } catch (err) {
      // Display user-friendly error messages
      if (err instanceof Error) {
        // Map specific error messages to user-friendly versions
        const errorMessage = err.message;
        
        if (errorMessage.includes('quota exceeded') || errorMessage.includes('Storage quota')) {
          setError('Unable to save your session. Please clear your browser storage and try again.');
        } else if (errorMessage.includes('temporarily unavailable')) {
          setError('The authentication service is temporarily unavailable. Please try again in a moment.');
        } else if (errorMessage.includes('Storage access denied')) {
          setError('Unable to access browser storage. Please check your browser settings.');
        } else {
          setError(errorMessage);
        }
      } else {
        setError('An unexpected error occurred. Please try again.');
      }
    } finally {
      setIsLoading(false);
    }
  };
  
  return (
    <form className={styles.form} onSubmit={handleSubmit}>
      <div className={styles.formGroup}>
        <label htmlFor="username" className={styles.label}>
          Username
        </label>
        <input
          id="username"
          type="text"
          className={styles.input}
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          disabled={isLoading}
          autoComplete="username"
          autoFocus
        />
      </div>
      
      <div className={styles.formGroup}>
        <label htmlFor="password" className={styles.label}>
          Password
        </label>
        <input
          id="password"
          type="password"
          className={styles.input}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          disabled={isLoading}
          autoComplete="current-password"
        />
      </div>
      
      {error && (
        <div className={styles.error} role="alert">
          {error}
        </div>
      )}
      
      <button
        type="submit"
        className={styles.submitButton}
        disabled={isLoading}
      >
        <span>{isLoading ? 'Signing in...' : 'Sign In'}</span>
      </button>
    </form>
  );
};
