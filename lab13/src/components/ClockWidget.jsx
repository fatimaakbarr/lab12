import { useEffect, useState } from 'react';

function formatTime(date) {
  return date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
}

function ClockWidget() {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    // A fresh new Date() every second, so the clock never shows an old value.
    const id = setInterval(() => setNow(new Date()), 1000);

    return () => {
      clearInterval(id);
      console.log('Clock stopped');
    };
  }, []);

  return (
    <div className="clock" aria-label="Current time">
      <span className="clock-time">{formatTime(now)}</span>
      <span className="clock-date">
        {now.toLocaleDateString('en-GB', { weekday: 'long', day: 'numeric', month: 'long' })}
      </span>
    </div>
  );
}

export default ClockWidget;
