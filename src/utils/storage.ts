import type { User } from '../types/auth.types';

const STORAGE_KEY = 'auth_user';

/**
 * Storage utility for managing user session persistence in localStorage
 */
export const storage = {
  /**
   * Retrieves the stored user from localStorage
   * @returns User object if found and valid, null otherwise
   */
  getUser: (): User | null => {
    try {
      const data = localStorage.getItem(STORAGE_KEY);
      if (!data) {
        return null;
      }
      
      const user = JSON.parse(data) as User;
      
      // Validate that the parsed data has the required User properties
      if (!user.id || !user.username || !user.email || !user.role) {
        console.warn('Invalid user data in localStorage');
        storage.clearUser();
        return null;
      }
      
      return user;
    } catch (error) {
      console.error('Error reading user from localStorage:', error);
      // Clear corrupted data
      storage.clearUser();
      return null;
    }
  },

  /**
   * Stores the user object in localStorage
   * @param user - User object to store
   * @throws Error if storage fails (quota exceeded or other errors)
   */
  setUser: (user: User): void => {
    try {
      // Validate user object before storing
      if (!user || typeof user !== 'object') {
        throw new Error('Invalid user object');
      }

      const serialized = JSON.stringify(user);
      
      // Check if serialized data is too large (basic check)
      if (serialized.length > 5000000) { // ~5MB limit
        throw new Error('User data is too large to store');
      }
      
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch (error) {
      // Handle quota exceeded or other localStorage errors
      if (error instanceof DOMException) {
        if (error.name === 'QuotaExceededError') {
          console.error('localStorage quota exceeded. Unable to store user session.');
          throw new Error('Storage quota exceeded');
        } else if (error.name === 'SecurityError') {
          console.error('localStorage access denied due to security settings.');
          throw new Error('Storage access denied');
        }
      }
      
      if (error instanceof Error) {
        console.error('Error storing user in localStorage:', error.message);
        throw error;
      }
      
      console.error('Unknown error storing user in localStorage:', error);
      throw new Error('Failed to store user session');
    }
  },

  /**
   * Removes the user session data from localStorage
   */
  clearUser: (): void => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch (error) {
      console.error('Error clearing user from localStorage:', error);
    }
  }
};
