import styles from './TeamPage.module.css';

/**
 * Team management page component
 * Placeholder for team management functionality (ROLE_MANAGER)
 */
const TeamPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Team Management</h1>
      
      <div className={styles.contentCard}>
        <p className={styles.description}>
          This page will contain team management functionality including:
        </p>
        <ul className={styles.featureList}>
          <li>View team members and their roles</li>
          <li>Assign tasks to team members</li>
          <li>Monitor team performance and progress</li>
          <li>Manage team schedules and availability</li>
          <li>Conduct team reviews and feedback sessions</li>
        </ul>
      </div>
    </div>
  );
};

export default TeamPage;
