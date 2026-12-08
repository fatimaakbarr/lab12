/** Renders the active toasts in the bottom-right corner. */
function ToastList({ toasts }) {
  return (
    <div className="toast-list" role="status" aria-live="polite">
      {toasts.map((toast) => (
        <div key={toast.id} className="toast">
          {toast.message}
        </div>
      ))}
    </div>
  );
}

export default ToastList;
