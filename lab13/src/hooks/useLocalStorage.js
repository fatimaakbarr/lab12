import { useEffect, useState } from 'react';

/**
 * useLocalStorage(key, initial)
 * Works like useState, but the value is saved in localStorage as JSON.
 * @param {string} key      localStorage key
 * @param {*}      initial  value used when nothing (or invalid JSON) is stored
 * @returns {[any, Function]} [value, setValue]; setValue is the stable setter from useState
 */
export function useLocalStorage(key, initial) {
  // Lazy initial state: localStorage is read only on the first render.
  const [value, setValue] = useState(() => {
    try {
      const saved = window.localStorage.getItem(key);
      return saved === null ? initial : JSON.parse(saved);
    } catch {
      // Invalid JSON or storage blocked (private mode, disabled cookies).
      return initial;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // Storage full or blocked: keep working with in-memory state only.
    }
  }, [key, value]);

  return [value, setValue];
}
