import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider } from './contexts/AuthProvider';
import { ErrorBoundary } from './components/common/ErrorBoundary';
import { ProtectedRoute } from './components/auth/ProtectedRoute';
import { Dashboard } from './components/dashboard/Dashboard';
import { ERole } from './types/auth.types';

// Pages
import { LoginPage } from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import ProfilePage from './pages/ProfilePage';
import UsersPage from './pages/UsersPage';
import CompaniesPage from './pages/CompaniesPage';
import CompanyProfilePage from './pages/CompanyProfilePage';
import EmployeesPage from './pages/EmployeesPage';
import TeamPage from './pages/TeamPage';
import TasksPage from './pages/TasksPage';
import ReportsPage from './pages/ReportsPage';
import SettingsPage from './pages/SettingsPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import NotFoundPage from './pages/NotFoundPage';

function App() {
  return (
    <ErrorBoundary>
      <BrowserRouter>
        <AuthProvider>
          <Routes>
            {/* Public routes */}
            <Route path="/login" element={<LoginPage />} />
            <Route path="/unauthorized" element={<UnauthorizedPage />} />
            
            {/* Protected routes with role-based access control */}
            <Route
              path="/dashboard"
              element={
                <ProtectedRoute>
                  <Dashboard />
                </ProtectedRoute>
              }
            >
              {/* Dashboard home - accessible to all authenticated users */}
              <Route index element={<DashboardPage />} />
              
              {/* Profile - accessible to all authenticated users */}
              <Route 
                path="profile" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER, ERole.ROLE_EMPLOYEE]}>
                    <ProfilePage />
                  </ProtectedRoute>
                } 
              />
              
              {/* User Management - SUPERADMIN only */}
              <Route 
                path="users" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_SUPERADMIN]}>
                    <UsersPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Company Management - SUPERADMIN only */}
              <Route 
                path="companies" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_SUPERADMIN]}>
                    <CompaniesPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Company Profile - COMPANY role only */}
              <Route 
                path="company-profile" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_COMPANY]}>
                    <CompanyProfilePage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Employee Management - SUPERADMIN, COMPANY, MANAGER */}
              <Route 
                path="employees" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER]}>
                    <EmployeesPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Team Management - MANAGER only */}
              <Route 
                path="team" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_MANAGER]}>
                    <TeamPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Tasks - EMPLOYEE and MANAGER */}
              <Route 
                path="tasks" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_EMPLOYEE, ERole.ROLE_MANAGER]}>
                    <TasksPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* Reports - SUPERADMIN, COMPANY, MANAGER */}
              <Route 
                path="reports" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_SUPERADMIN, ERole.ROLE_COMPANY, ERole.ROLE_MANAGER]}>
                    <ReportsPage />
                  </ProtectedRoute>
                } 
              />
              
              {/* System Settings - SUPERADMIN only */}
              <Route 
                path="settings" 
                element={
                  <ProtectedRoute allowedRoles={[ERole.ROLE_SUPERADMIN]}>
                    <SettingsPage />
                  </ProtectedRoute>
                } 
              />
            </Route>
            
            {/* Redirect from root to dashboard */}
            <Route path="/" element={<Navigate to="/dashboard" replace />} />
            
            {/* Catch-all route for 404 */}
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </AuthProvider>
      </BrowserRouter>
    </ErrorBoundary>
  );
}

export default App;
