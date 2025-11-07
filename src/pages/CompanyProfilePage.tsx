import styles from './CompanyProfilePage.module.css';

/**
 * Company profile page component
 * Placeholder for company profile management (ROLE_COMPANY)
 */
const CompanyProfilePage = () => {
  return (
    <div className={styles.container}>
      <h1 className={styles.title}>Company Profile</h1>
      
      <div className={styles.contentCard}>
        <p className={styles.description}>
          This page will contain company profile management functionality including:
        </p>
        <ul className={styles.featureList}>
          <li>View and edit company information</li>
          <li>Manage company branding and logo</li>
          <li>Update contact details and address</li>
          <li>Configure company settings and preferences</li>
          <li>View subscription and billing information</li>
        </ul>
      </div>
    </div>
  );
};

export default CompanyProfilePage;
