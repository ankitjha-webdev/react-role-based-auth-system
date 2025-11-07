import { createContext, useContext } from 'react';
import type { AuthContextType } from '../types/auth.types';

/**
 * Authentication context for managing auth state throughout the application
 */
export const AuthContext = createContext<AuthContextType | undefined>(undefined);

/**
 * Custom hook to access the authentication context
 * @throws Error if used outside of AuthProvider
 * @returns AuthContextType with user state and auth methods
 */
export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  
  return context;
};
