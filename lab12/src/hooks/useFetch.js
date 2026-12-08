import { useCallback, useEffect, useState } from 'react';

/**
 * Loads JSON from `url` and returns { data, loading, error, refetch }.
 * - Checks response.ok, because fetch does not throw for 404 / 500.
 * - Cancels the request in the effect cleanup with an AbortController
 *   (when the url changes or the component unmounts) and ignores that abort.
 */
function useFetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [reloadCount, setReloadCount] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    async function load() {
      setLoading(true);
      setError(null);
      try {
        const response = await fetch(url, { signal: controller.signal });
        if (!response.ok) {
          throw new Error(`Request failed with status ${response.status}`);
        }
        const json = await response.json();
        setData(json);
        setLoading(false);
      } catch (err) {
        if (err.name === 'AbortError') return; // request was cancelled on purpose
        setError(err.message || 'Something went wrong');
        setLoading(false);
      }
    }

    load();

    return () => controller.abort();
  }, [url, reloadCount]);

  const refetch = useCallback(() => {
    setReloadCount((count) => count + 1);
  }, []);

  return { data, loading, error, refetch };
}

export default useFetch;
