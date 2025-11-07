// Menu configuration with role-based access control

import { ERole } from '../types/auth.types';
import type { MenuConfig } from '../types/menu.types';

export const menuConfig: MenuConfig = {
  items: [
    {
      id: 'dashboard',
      label: 'Dashboard',
      path: '/dashboard',
      roles: [ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER, ERole.ROLE_EMPLOYEE]
    },
    {
      id: 'users',
      label: 'User Management',
      path: '/dashboard/users',
      roles: [ERole.ROLE_SUPERADMIN]
    },
    {
      id: 'companies',
      label: 'Company Management',
      path: '/dashboard/companies',
      roles: [ERole.ROLE_SUPERADMIN]
    },
    {
      id: 'company-profile',
      label: 'Company Profile',
      path: '/dashboard/company-profile',
      roles: [ERole.ROLE_COMPANY]
    },
    {
      id: 'employees',
      label: 'Employee Management',
      path: '/dashboard/employees',
      roles: [ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER]
    },
    {
      id: 'team',
      label: 'Team Management',
      path: '/dashboard/team',
      roles: [ERole.ROLE_MANAGER]
    },
    {
      id: 'tasks',
      label: 'Tasks',
      path: '/dashboard/tasks',
      roles: [ERole.ROLE_EMPLOYEE, ERole.ROLE_MANAGER]
    },
    {
      id: 'profile',
      label: 'My Profile',
      path: '/dashboard/profile',
      roles: [ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER, ERole.ROLE_EMPLOYEE]
    },
    {
      id: 'reports',
      label: 'Reports',
      path: '/dashboard/reports',
      roles: [ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER]
    },
    {
      id: 'settings',
      label: 'System Settings',
      path: '/dashboard/settings',
      roles: [ERole.ROLE_SUPERADMIN]
    }
  ]
};
