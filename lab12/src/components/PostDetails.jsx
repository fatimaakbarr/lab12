import { API_URL } from '../config';
import useFetch from '../hooks/useFetch';
import ErrorMessage from './ui/ErrorMessage';
import Spinner from './ui/Spinner';
import styles from './PostsPage.module.css';

/**
 * Rendered only inside the open AccordionItem, so the comments request
 * is sent only when the user opens a post.
 */
function PostDetails({ post }) {
  const { data: comments, loading, error, refetch } = useFetch(
    `${API_URL}/posts/${post.id}/comments`
  );

  return (
    <div>
      <p className={styles.body}>{post.body}</p>

      <h4 className={styles.commentsTitle}>Comments</h4>
      {loading && <Spinner label="Loading comments..." />}
      {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}
      {!loading && !error && comments?.length === 0 && (
        <p className={styles.muted}>No comments yet.</p>
      )}
      {!loading && !error && comments?.length > 0 && (
        <ul className={styles.comments}>
          {comments.map((comment) => (
            <li key={comment.id} className={styles.comment}>
              <span className={styles.commentName}>{comment.name}</span>
              <span className={styles.commentEmail}>{comment.email}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

export default PostDetails;
