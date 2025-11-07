import styles from './TasksPage.module.css';

/**
 * Tasks page component
 * Placeholder for task management functionality (ROLE_EMPLOYEE, ROLE_MANAGER)
 */
const TasksPage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Tasks</h1>
      
      <div className={styles.contentCard}>
        <p className={styles.description}>
          This page will contain task management functionality including:
        </p>
        <ul className={styles.featureList}>
          <li>View assigned tasks and their status</li>
          <li>Create new tasks and assign to team members</li>
          <li>Update task progress and completion status</li>
          <li>Set task priorities and deadlines</li>
          <li>Track time spent on tasks</li>
        </ul>
      </div>
    </div>
  );
};

export default TasksPage;
