import { useOnlineStatus } from '../hooks/useOnlineStatus';

function OfflineBanner() {
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div className="offline-banner" role="alert">
      You are offline. Your tasks are still saved on this device.
    </div>
  );
}

export default OfflineBanner;
