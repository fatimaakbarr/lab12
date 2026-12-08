import { useState } from 'react';
import { API_URL } from '../config';
import useFetch from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';
import UserCard from './UserCard';
import styles from './UsersSection.module.css';

// Hard-coded user without `address` and `company` to prove UserCard is safe.
const INCOMPLETE_USER = {
  id: 'test-user',
  name: 'Test User (no address)',
  email: 'test.user@example.com',
};

function UsersSection() {
  const { data: users, loading, error, refetch } = useFetch(`${API_URL}/users`);
  const [search, setSearch] = useState('');

  const query = search.trim().toLowerCase();
  const allUsers = [...(users ?? []), INCOMPLETE_USER];
  const visibleUsers = allUsers.filter((user) => user.name.toLowerCase().includes(query));

  return (
    <section>
      <div className={styles.heading}>
        <h2>Users</h2>
        <SearchInput
          label="Filter by name"
          placeholder="e.g. Leanne"
          value={search}
          onChange={setSearch}
        />
      </div>

      {loading && <Spinner label="Loading users..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && (
        <div className={styles.grid}>
          {visibleUsers.map((user) => (
            <UserCard key={user.id} user={user} />
          ))}
          {visibleUsers.length === 0 && <p className={styles.muted}>No users found</p>}
        </div>
      )}
    </section>
  );
}

export default UsersSection;
