# Role-Based Access Control

This document describes the role-based access control (RBAC) implementation in the authentication system.

## Overview

The application implements comprehensive role-based access control at both the routing level and the UI level. Users are restricted from accessing resources they don't have permission for.

## User Roles

The system supports four distinct roles:

1. **ROLE_SUPERADMIN** - Full system access
2. **ROLE_COMPANY** - Company management access
3. **ROLE_MANAGER** - Team and employee management
4. **ROLE_EMPLOYEE** - Personal tasks and profile access

## Route Protection

### Implementation

Routes are protected using the `ProtectedRoute` component which:
- Checks if the user is authenticated
- Validates if the user has the required role(s) for the route
- Redirects unauthenticated users to `/login`
- Redirects unauthorized users to `/unauthorized`

### Route Access Matrix

| Route | SUPERADMIN | COMPANY | MANAGER | EMPLOYEE |
|-------|------------|---------|---------|----------|
| `/dashboard` | ✓ | ✓ | ✓ | ✓ |
| `/dashboard/profile` | ✓ | ✓ | ✓ | ✓ |
| `/dashboard/users` | ✓ | ✗ | ✗ | ✗ |
| `/dashboard/companies` | ✓ | ✗ | ✗ | ✗ |
| `/dashboard/company-profile` | ✗ | ✓ | ✗ | ✗ |
| `/dashboard/employees` | ✓ | ✓ | ✓ | ✗ |
| `/dashboard/team` | ✗ | ✗ | ✓ | ✗ |
| `/dashboard/tasks` | ✗ | ✗ | ✓ | ✓ |
| `/dashboard/reports` | ✓ | ✓ | ✓ | ✗ |
| `/dashboard/settings` | ✓ | ✗ | ✗ | ✗ |

## UI-Level Protection

### Sidebar Menu Filtering

The sidebar automatically filters menu items based on the user's role. Users only see navigation links for routes they have access to.

**Implementation:** `src/components/dashboard/Sidebar.tsx`

```typescript
const getFilteredMenuItems = (): MenuItem[] => {
  if (!user) return [];
  
  return menuConfig.items.filter(item => 
    item.roles.includes(user.role)
  );
};
```

### Menu Configuration

Menu items are configured with role restrictions in `src/data/menuConfig.ts`:

```typescript
{
  id: 'users',
  label: 'User Management',
  path: '/dashboard/users',
  roles: [ERole.ROLE_SUPERADMIN]
}
```

## User Experience

### Unauthorized Access Attempt

When a user tries to access a route they don't have permission for:

1. The `ProtectedRoute` component checks the user's role
2. If the role is not in the `allowedRoles` array, the user is redirected to `/unauthorized`
3. The Unauthorized page displays:
   - A clear "Access Denied" message
   - Information about the restriction
   - Options to go back or return to the dashboard

### Navigation Prevention

Users cannot see or navigate to restricted routes through the UI:
- Sidebar menu items are filtered by role
- Direct URL access is blocked by route protection
- Unauthorized attempts redirect to the unauthorized page

## Testing Access Control

To test the role-based access control:

1. **Login as different users:**
   - `superadmin` / `admin123` - Full access
   - `company1` / `company123` - Company access
   - `manager1` / `manager123` - Manager access
   - `employee1` / `employee123` - Employee access

2. **Try accessing restricted routes:**
   - Login as an employee
   - Try to navigate to `/dashboard/users` (should redirect to unauthorized)
   - Try to navigate to `/dashboard/settings` (should redirect to unauthorized)

3. **Verify sidebar filtering:**
   - Login as different roles
   - Observe that only permitted menu items are visible

## Security Considerations

### Client-Side Protection

The current implementation provides client-side route protection:
- Routes are protected at the React Router level
- Menu items are filtered based on user role
- Unauthorized access attempts are blocked

### Backend Integration

When integrating with a real backend:
- All API endpoints should validate user permissions server-side
- JWT tokens should include role information
- Backend should enforce the same access control rules
- Never rely solely on client-side protection for security

## Code References

- **Route Protection:** `src/components/auth/ProtectedRoute.tsx`
- **Route Configuration:** `src/App.tsx`
- **Menu Configuration:** `src/data/menuConfig.ts`
- **Sidebar Filtering:** `src/components/dashboard/Sidebar.tsx`
- **Unauthorized Page:** `src/pages/UnauthorizedPage.tsx`
- **Role Definitions:** `src/types/auth.types.ts`
