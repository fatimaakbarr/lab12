import { useState } from 'react';
import Card from './ui/Card';
import ClockWidget from './ClockWidget';

function ClockPanel() {
  const [showClock, setShowClock] = useState(true);

  return (
    <Card
      title="Clock"
      actions={
        <label className="check">
          <input type="checkbox" checked={showClock} onChange={(e) => setShowClock(e.target.checked)} />
          Show clock
        </label>
      }
    >
      {showClock ? <ClockWidget /> : <p className="muted">The clock is hidden (its interval was cleared).</p>}
    </Card>
  );
}

export default ClockPanel;
