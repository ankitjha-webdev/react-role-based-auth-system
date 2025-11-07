import { useAuth } from '../contexts/AuthContext';
import styles from './ProfilePage.module.css';

/**
 * User profile page component
 * Displays detailed user information from authentication context
 */
const ProfilePage = () => {
  const { user } = useAuth();

  return (
    <div className={styles.container}>
      <h1 className={styles.title}>My Profile</h1>
      
      <div className={styles.profileCard}>
        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Personal Information</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.label}>First Name:</span>
              <span className={styles.value}>{user?.firstName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Last Name:</span>
              <span className={styles.value}>{user?.lastName}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Email:</span>
              <span className={styles.value}>{user?.email}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Username:</span>
              <span className={styles.value}>{user?.username}</span>
            </div>
          </div>
        </div>

        <div className={styles.section}>
          <h2 className={styles.sectionTitle}>Account Details</h2>
          <div className={styles.infoGrid}>
            <div className={styles.infoItem}>
              <span className={styles.label}>User ID:</span>
              <span className={styles.value}>{user?.id}</span>
            </div>
            <div className={styles.infoItem}>
              <span className={styles.label}>Role:</span>
              <span className={styles.roleBadge}>{user?.role}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfilePage;
