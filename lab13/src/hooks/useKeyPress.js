import { useEffect, useRef } from 'react';

/**
 * useKeyPress(key, handler)
 * Calls `handler(event)` when `key` is pressed anywhere on the page,
 * except while the user is typing in an input, textarea or select.
 * @param {string}   key      e.g. 'n' (case-insensitive)
 * @param {Function} handler  called with the KeyboardEvent
 * @returns {void}
 */
export function useKeyPress(key, handler) {
  // Keep the latest handler in a ref so the listener does not have to be
  // removed and added again every time the caller passes a new function.
  const handlerRef = useRef(handler);

  useEffect(() => {
    handlerRef.current = handler;
  }, [handler]);

  useEffect(() => {
    function onKeyDown(event) {
      const tag = event.target.tagName;
      const isTyping = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || event.target.isContentEditable;
      if (isTyping || event.ctrlKey || event.metaKey || event.altKey) return;
      if (event.key.toLowerCase() === key.toLowerCase()) {
        handlerRef.current(event);
      }
    }

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [key]);
}
