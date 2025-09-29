import { useState, useEffect } from 'react';
import TimerCard from './TimerCard';

const TimerDashboard = () => {
  const [riders, setRiders] = useState([0]); // array of rider IDs
  const [allAttempts, setAllAttempts] = useState([]);
  const [trackName, setTrackName] = useState('');

  useEffect(() => {
    const saved = localStorage.getItem('riderAttempts');
    if (saved) setAllAttempts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('riderAttempts', JSON.stringify(allAttempts));
  }, [allAttempts]);

  useEffect(() => {
    const saved = localStorage.getItem('riderAttempts');
    if (saved) setAllAttempts(JSON.parse(saved));
  }, []);

  const handleExport = (result) => {
    setAllAttempts((prev) => [...prev, result]);
  };

  const exportAllToClipboard = () => {
    navigator.clipboard.writeText(allAttempts.join('\n'));
    alert('All attempts copied to clipboard!');
  };

  return (
    <div>
      <button onClick={() => setRiders([...riders, riders.length])}>
        Add Rider
      </button>
      <button onClick={exportAllToClipboard}>Export All</button>
      <input
        type="text"
        value={trackName}
        onChange={(e) => setTrackName(e.target.value)}
        placeholder="Track Name"
        className="timer-input"
      />

      <div className="timer-grid">
        {riders.map((id) => (
          <TimerCard key={id} onExport={handleExport} />
        ))}
      </div>
    </div>
  );
};
export default TimerDashboard;
