import { useEffect, useState } from 'react';

/**
 * useDebounce(value, delay)
 * @param {*}      value  the value that changes quickly (e.g. search text)
 * @param {number} delay  milliseconds without changes before it is accepted
 * @returns {*} the last value that stayed unchanged for `delay` ms
 */
export function useDebounce(value, delay) {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(timer); // a new keystroke cancels the old timer
  }, [value, delay]);

  return debounced;
}
