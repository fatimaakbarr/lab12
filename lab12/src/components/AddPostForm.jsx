import { useId, useState } from 'react';
import { API_URL } from '../config';
import Button from './ui/Button';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import styles from './PostsPage.module.css';

function AddPostForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [body, setBody] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const bodyId = useId();

  const canSubmit = title.trim() !== '' && body.trim() !== '' && !submitting;

  async function handleSubmit(event) {
    event.preventDefault();
    if (!canSubmit) return;

    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch(`${API_URL}/posts`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title: title.trim(), body: body.trim(), userId: 1 }),
      });
      if (!response.ok) {
        throw new Error(`Saving failed with status ${response.status}`);
      }
      const saved = await response.json();

      // The API always answers with id 101, so we create our own unique id.
      onAdd({ ...saved, id: `local-${crypto.randomUUID()}`, isNew: true });
      setTitle('');
      setBody('');
    } catch (err) {
      // Keep the text in the form so the user can try again.
      setError(err.message || 'Saving failed');
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <Card title="Add a post">
      <form className={styles.form} onSubmit={handleSubmit}>
        <SearchInput
          type="text"
          label="Title"
          placeholder="Post title"
          value={title}
          onChange={setTitle}
        />
        <div className={styles.field}>
          <label htmlFor={bodyId} className={styles.label}>
            Text
          </label>
          <textarea
            id={bodyId}
            className={styles.textarea}
            placeholder="Write something..."
            value={body}
            onChange={(event) => setBody(event.target.value)}
          />
        </div>
        {error && <ErrorMessage message={error} />}
        <div>
          <Button type="submit" disabled={!canSubmit}>
            {submitting ? 'Adding...' : 'Add post'}
          </Button>
        </div>
      </form>
    </Card>
  );
}

export default AddPostForm;
