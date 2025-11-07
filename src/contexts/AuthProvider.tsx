import { useState, useEffect, type ReactNode } from 'react';
import { AuthContext } from './AuthContext';
import type { AuthState, LoginCredentials } from '../types/auth.types';
import { authService } from '../services/authService';
import { storage } from '../utils/storage';

interface AuthProviderProps {
  children: ReactNode;
}

/**
 * AuthProvider component that manages authentication state and provides
 * auth methods to the application
 */
export const AuthProvider = ({ children }: AuthProviderProps) => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true
  });

  // Initialize auth state from localStorage on mount
  useEffect(() => {
    const initializeAuth = () => {
      try {
        const storedUser = storage.getUser();
        
        // Validate stored user data structure
        if (storedUser) {
          // Check if user object has all required properties
          const isValidUser = 
            storedUser.id && 
            storedUser.username && 
            storedUser.email && 
            storedUser.role &&
            storedUser.firstName &&
            storedUser.lastName;
          
          if (!isValidUser) {
            console.warn('Invalid session data detected, clearing storage');
            storage.clearUser();
            setAuthState({
              user: null,
              isAuthenticated: false,
              isLoading: false
            });
            return;
          }
          
          // Validate session with auth service
          if (authService.validateSession()) {
            // Valid session found, restore user
            setAuthState({
              user: storedUser,
              isAuthenticated: true,
              isLoading: false
            });
          } else {
            // Session validation failed, clear stale data
            storage.clearUser();
            setAuthState({
              user: null,
              isAuthenticated: false,
              isLoading: false
            });
          }
        } else {
          // No stored user, set unauthenticated state
          setAuthState({
            user: null,
            isAuthenticated: false,
            isLoading: false
          });
        }
      } catch (error) {
        console.error('Error initializing auth state:', error);
        // On any error, clear storage and set unauthenticated state
        try {
          storage.clearUser();
        } catch (clearError) {
          console.error('Error clearing storage:', clearError);
        }
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false
        });
      }
    };

    initializeAuth();
  }, []);

  /**
   * Authenticates a user with the provided credentials
   * @param credentials - Username and password
   * @throws Error if authentication fails
   */
  const login = async (credentials: LoginCredentials): Promise<void> => {
    try {
      // Call auth service to validate credentials
      const user = await authService.login(credentials);
      
      // Store user in localStorage
      try {
        storage.setUser(user);
      } catch (storageError) {
        // Handle storage errors (e.g., quota exceeded)
        if (storageError instanceof DOMException && storageError.name === 'QuotaExceededError') {
          throw new Error('Unable to save session. Please clear your browser storage and try again.');
        }
        throw new Error('Failed to save session. Please try again.');
      }
      
      // Update auth state
      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false
      });
    } catch (error) {
      // Provide user-friendly error messages
      if (error instanceof Error) {
        throw error;
      }
      throw new Error('An unexpected error occurred. Please try again.');
    }
  };

  /**
   * Logs out the current user and clears session data
   */
  const logout = (): void => {
    // Clear user from localStorage
    storage.clearUser();
    
    // Reset auth state
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false
    });
  };

  const contextValue = {
    ...authState,
    login,
    logout
  };

  return (
    <AuthContext.Provider value={contextValue}>
      {children}
    </AuthContext.Provider>
  );
};
