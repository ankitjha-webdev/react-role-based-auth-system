// Mock user data for authentication testing

import { ERole } from '../types/auth.types';

export interface MockUser {
  id: string;
  username: string;
  password: string;
  email: string;
  role: ERole;
  firstName: string;
  lastName: string;
}

export const mockUsers: MockUser[] = [
  {
    id: '1',
    username: 'superadmin',
    password: 'super123',
    email: 'superadmin@example.com',
    role: ERole.ROLE_SUPERADMIN,
    firstName: 'Super',
    lastName: 'Admin'
  },
  {
    id: '2',
    username: 'company',
    password: 'company123',
    email: 'company@example.com',
    role: ERole.ROLE_COMPANY,
    firstName: 'Company',
    lastName: 'Manager'
  },
  {
    id: '3',
    username: 'manager',
    password: 'manager123',
    email: 'manager@example.com',
    role: ERole.ROLE_MANAGER,
    firstName: 'Team',
    lastName: 'Manager'
  },
  {
    id: '4',
    username: 'employee',
    password: 'employee123',
    email: 'employee@example.com',
    role: ERole.ROLE_EMPLOYEE,
    firstName: 'John',
    lastName: 'Employee'
  }
];
