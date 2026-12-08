import { createContext, useContext } from 'react';

export const ToastContext = createContext(null);

/** Read the toast context: { showToast(message) }. */
export function useToast() {
  const context = useContext(ToastContext);
  if (context === null) {
    throw new Error('useToast() must be used inside <ToastProvider>.');
  }
  return context;
}
