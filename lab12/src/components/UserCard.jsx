import Card from './ui/Card';
import styles from './UsersSection.module.css';

/** Receives the whole user object as one prop and reads nested values safely. */
function UserCard({ user }) {
  const name = user?.name ?? 'Unknown name';
  const email = user?.email ?? 'No email';
  const city = user?.address?.city ?? 'Unknown city';
  const company = user?.company?.name ?? 'No company';
  const lat = user?.address?.geo?.lat ?? 'n/a';
  const lng = user?.address?.geo?.lng ?? 'n/a';

  return (
    <Card title={name} footer={<span>📍 {lat}, {lng}</span>}>
      <dl className={styles.details}>
        <dt>Email</dt>
        <dd>{email}</dd>
        <dt>City</dt>
        <dd>{city}</dd>
        <dt>Company</dt>
        <dd>{company}</dd>
      </dl>
    </Card>
  );
}

export default UserCard;
