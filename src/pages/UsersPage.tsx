import styles from './UsersPage.module.css';

/**
 * User management page component
 * Placeholder for user management functionality (ROLE_SUPERADMIN)
 */
const UsersPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>User Management</h1>
      
      <div className={styles.contentCard}>
        <p className={styles.description}>
          This page will contain user management functionality including:
        </p>
        <ul className={styles.featureList}>
          <li>View all users across the system</li>
          <li>Create new user accounts</li>
          <li>Edit user information and roles</li>
          <li>Deactivate or delete user accounts</li>
          <li>Manage user permissions</li>
        </ul>
      </div>
    </div>
  );
};

export default UsersPage;
