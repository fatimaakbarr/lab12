import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import ToastList from '../components/ui/ToastList';
import { ToastContext } from './toastContext';

const TOAST_DURATION = 3000;

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);
  const timersRef = useRef(new Set()); // timer ids, not needed for rendering

  const showToast = useCallback((message) => {
    const id = crypto.randomUUID();
    setToasts((current) => [...current, { id, message }]);

    const timer = setTimeout(() => {
      setToasts((current) => current.filter((toast) => toast.id !== id));
      timersRef.current.delete(timer);
    }, TOAST_DURATION);
    timersRef.current.add(timer);
  }, []);

  // Clear all pending timers when the provider unmounts.
  useEffect(() => {
    const timers = timersRef.current;
    return () => {
      timers.forEach(clearTimeout);
      timers.clear();
    };
  }, []);

  // Only the stable showToast is shared, so consumers never re-render
  // because a toast appeared or disappeared.
  const value = useMemo(() => ({ showToast }), [showToast]);

  return (
    <ToastContext.Provider value={value}>
      {children}
      <ToastList toasts={toasts} />
    </ToastContext.Provider>
  );
}
