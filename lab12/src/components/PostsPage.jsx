import { useState } from 'react';
import { API_URL, POSTS_PER_PAGE } from '../config';
import useFetch from '../hooks/useFetch';
import Accordion from './ui/Accordion';
import AccordionItem from './ui/AccordionItem';
import Button from './ui/Button';
import ButtonGroup from './ui/ButtonGroup';
import Card from './ui/Card';
import ErrorMessage from './ui/ErrorMessage';
import SearchInput from './ui/SearchInput';
import Spinner from './ui/Spinner';
import AddPostForm from './AddPostForm';
import PostDetails from './PostDetails';
import styles from './PostsPage.module.css';

function PostsPage() {
  // Fetched list: never changed by this component.
  const { data: fetchedPosts, loading, error, refetch } = useFetch(`${API_URL}/posts?_limit=20`);

  // Local changes, kept separately from the fetched data.
  const [addedPosts, setAddedPosts] = useState([]);
  const [deletedIds, setDeletedIds] = useState([]);
  const [deletingIds, setDeletingIds] = useState([]);
  const [deleteErrors, setDeleteErrors] = useState({});

  const [search, setSearch] = useState('');
  const [page, setPage] = useState(1);

  // ---- derived values ----
  const allPosts = [...addedPosts, ...(fetchedPosts ?? [])].filter(
    (post) => !deletedIds.includes(post.id)
  );
  const query = search.trim().toLowerCase();
  const filteredPosts = allPosts.filter((post) => post.title.toLowerCase().includes(query));
  const totalPages = Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE));
  const currentPage = Math.min(page, totalPages); // stays valid after a deletion
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const currentPosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);

  function handleSearch(newText) {
    setSearch(newText);
    setPage(1);
  }

  function handleAdd(post) {
    setAddedPosts((current) => [post, ...current]);
    setSearch('');
    setPage(1);
  }

  async function handleDelete(id) {
    setDeletingIds((current) => [...current, id]);
    setDeleteErrors((current) => {
      const { [id]: _removed, ...rest } = current;
      return rest;
    });

    try {
      const response = await fetch(`${API_URL}/posts/${id}`, { method: 'DELETE' });
      if (!response.ok) {
        throw new Error(`Delete failed with status ${response.status}`);
      }
      setDeletedIds((current) => [...current, id]);
      // Keep the page number valid: if the last post of the last page was
      // removed, move back one page.
      const pagesAfterDelete = Math.max(
        1,
        Math.ceil((filteredPosts.length - 1) / POSTS_PER_PAGE)
      );
      setPage((current) => Math.min(current, pagesAfterDelete));
    } catch (err) {
      setDeleteErrors((current) => ({ ...current, [id]: err.message || 'Delete failed' }));
    } finally {
      setDeletingIds((current) => current.filter((item) => item !== id));
    }
  }

  return (
    <>
      <AddPostForm onAdd={handleAdd} />

      <Card
        title="Posts"
        footer={
          !loading &&
          !error && (
            <>
              <span>
                Page {currentPage} of {totalPages} · {filteredPosts.length} posts
              </span>
              <ButtonGroup size="sm" variant="secondary" label="Pagination">
                <Button
                  onClick={() => setPage(currentPage - 1)}
                  disabled={currentPage === 1}
                >
                  ← Previous
                </Button>
                <Button
                  onClick={() => setPage(currentPage + 1)}
                  disabled={currentPage === totalPages}
                >
                  Next →
                </Button>
              </ButtonGroup>
            </>
          )
        }
      >
        <div className={styles.toolbar}>
          <SearchInput
            label="Search by title"
            placeholder="e.g. dolor"
            value={search}
            onChange={handleSearch}
          />
        </div>

        {loading && <Spinner label="Loading posts..." />}

        {!loading && error && <ErrorMessage message={error} onRetry={refetch} />}

        {!loading && !error && currentPosts.length === 0 && (
          <p className={styles.empty}>No posts found</p>
        )}

        {!loading && !error && currentPosts.length > 0 && (
          <Accordion key={`${currentPage}-${query}`}>
            {currentPosts.map((post) => {
              const isDeleting = deletingIds.includes(post.id);
              return (
                <AccordionItem
                  key={post.id}
                  title={post.title}
                  badge={post.isNew ? 'new' : null}
                  actions={
                    <>
                      {deleteErrors[post.id] && (
                        <span className={styles.rowError} role="alert">
                          {deleteErrors[post.id]}
                        </span>
                      )}
                      <Button
                        variant="danger"
                        size="sm"
                        disabled={isDeleting}
                        onClick={() => handleDelete(post.id)}
                      >
                        {isDeleting ? 'Deleting...' : 'Delete'}
                      </Button>
                    </>
                  }
                >
                  <PostDetails post={post} />
                </AccordionItem>
              );
            })}
          </Accordion>
        )}
      </Card>
    </>
  );
}

export default PostsPage;
