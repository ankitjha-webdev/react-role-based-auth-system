import type { LoginCredentials, User } from '../types/auth.types';
import { mockUsers } from '../data/mockUsers';
import { storage } from '../utils/storage';

/**
 * Authentication service for handling user login and session validation
 */
class AuthService {
  /**
   * Authenticates a user with the provided credentials
   * @param credentials - Username and password
   * @returns User object (without password) on successful authentication
   * @throws Error with descriptive message if authentication fails
   */
  async login(credentials: LoginCredentials): Promise<User> {
    try {
      const { username, password } = credentials;

      // Validate input
      if (!username || !password) {
        throw new Error('Username and password are required');
      }

      if (username.trim().length === 0 || password.trim().length === 0) {
        throw new Error('Username and password cannot be empty');
      }

      // Simulate network delay for realistic behavior
      await new Promise(resolve => setTimeout(resolve, 300));

      // Simulate potential network errors (for testing purposes)
      // In production, this would be actual network error handling
      if (!mockUsers || mockUsers.length === 0) {
        throw new Error('Authentication service is temporarily unavailable. Please try again later.');
      }

      // Find user by username
      const mockUser = mockUsers.find(user => user.username === username);

      if (!mockUser) {
        throw new Error('Invalid username or password');
      }

      // Validate password (plain text comparison for mock data)
      if (mockUser.password !== password) {
        throw new Error('Invalid username or password');
      }

      // Return user object without password
      const user: User = {
        id: mockUser.id,
        username: mockUser.username,
        email: mockUser.email,
        role: mockUser.role,
        firstName: mockUser.firstName,
        lastName: mockUser.lastName
      };

      return user;
    } catch (error) {
      // Handle different error types
      if (error instanceof Error) {
        throw error;
      }
      
      // Handle unexpected errors
      console.error('Unexpected error during login:', error);
      throw new Error('An unexpected error occurred during login. Please try again.');
    }
  }

  /**
   * Validates the current session by checking stored user data
   * @returns true if session is valid, false otherwise
   */
  validateSession(): boolean {
    try {
      const storedUser = storage.getUser();
      
      if (!storedUser) {
        return false;
      }

      // Verify that the stored user still exists in mock data
      // This simulates checking if the user account is still active
      const mockUser = mockUsers.find(user => user.id === storedUser.id);
      
      if (!mockUser) {
        // User no longer exists, clear invalid session
        storage.clearUser();
        return false;
      }

      // Verify that critical user properties match
      if (
        mockUser.username !== storedUser.username ||
        mockUser.role !== storedUser.role
      ) {
        // User data has changed, clear outdated session
        storage.clearUser();
        return false;
      }

      return true;
    } catch (error) {
      console.error('Error validating session:', error);
      return false;
    }
  }
}

// Export singleton instance
export const authService = new AuthService();
