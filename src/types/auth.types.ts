// Authentication related type definitions

export enum ERole {
  ROLE_SUPERADMIN = 'ROLE_SUPERADMIN',
  ROLE_COMPANY = 'ROLE_COMPANY',
  ROLE_EMPLOYEE = 'ROLE_EMPLOYEE',
  ROLE_MANAGER = 'ROLE_MANAGER'
}

export interface User {
  id: string;
  username: string;
  email: string;
  role: ERole;
  firstName: string;
  lastName: string;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  username: string;
  password: string;
}

export interface AuthContextType extends AuthState {
  login: (credentials: LoginCredentials) => Promise<void>;
  logout: () => void;
}
