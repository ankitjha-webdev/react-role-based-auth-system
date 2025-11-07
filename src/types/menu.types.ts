// Menu related type definitions

import { ERole } from './auth.types';

export interface MenuItem {
  id: string;
  label: string;
  path: string;
  icon?: string;
  roles: ERole[];
  children?: MenuItem[];
}

export interface MenuConfig {
  items: MenuItem[];
}
