import React, { useEffect, useState } from 'react';

function getStats() {
  const storedAttempts = localStorage.getItem('riderAttempts');
  if (!storedAttempts) {
    console.warn('No riderAttempts found in localStorage.');
    return;
  }

  try {
    const allAttempts = JSON.parse(storedAttempts);

    // Now you can process allAttempts as needed
    const times = allAttempts.map((line) => {
      const timeStr = line.split(',').pop().trim();
      const [min, sec] = timeStr.split(':').map(parseFloat);
      return min * 60 + sec;
    });

    const fastestAttempt = allAttempts.reduce((fastest, current) => {
      return current.timeTaken < fastest.timeTaken ? current : fastest;
    }, allAttempts[0]);

    const total = allAttempts.length;
    const fastest = Math.min(...times);
    const fastestRider = fastestAttempt.riderName;
    const fastestTime = fastestAttempt.timeTaken;
    const average = times.reduce((a, b) => a + b, 0) / total;

    return {
      total,
      fastest: fastest.toFixed(3),
      fastestRider,
      fastestTime,
      average: average.toFixed(3),
    };
  } catch (error) {
    console.error('Failed to parse riderAttempts from localStorage:', error);
  }
}

function SummaryPanel() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    const computedStats = getStats();
    setStats(computedStats);
  }, []);

  if (!stats) return <p>Loading stats...</p>;

  return (
    <div className="summary-panel">
      <h2>Race Summary</h2>
      <ul>
        <li>
          <strong>Total Attempts:</strong> {stats.total}
        </li>
        <li>
          <strong>Fastest Time:</strong> {stats.fastest}s
        </li>
        <li>
          <strong>Average Time:</strong> {stats.average}s
        </li>
        <li>
          <strong>Fastest Rider:</strong> {stats.fastestRider}
        </li>
      </ul>
    </div>
  );
}

export default SummaryPanel;
