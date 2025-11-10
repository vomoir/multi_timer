import { useState, useEffect } from 'react';
import useTimerStore from '../store/timerStore';
import TimerCard from './TimerCard';
import SummaryPanel from './summaryPanel';
// import SummaryPanel from './SummaryPanel';

const TimerDashboard = () => {
  const [reportTimestamp, setReportTimestamp] = useState('');
  const tracks = useTimerStore((state) => state.tracks);
  const addTrack = useTimerStore((state) => state.addTrack);
  const [allAttempts, setAllAttempts] = useState([]);
  const [riders, setRiders] = useState([0]); // array of rider IDs
  const [trackName, setTrackName] = useState('');
  const [showReport, setShowReport] = useState(false);
  const [stopSignal, setStopSignal] = useState(0);
  const [resetSignal, setResetSignal] = useState(0);

  useEffect(() => {
    const saved = localStorage.getItem('riderAttempts');
    if (saved) setAllAttempts(JSON.parse(saved));
  }, []);

  useEffect(() => {
    localStorage.setItem('riderAttempts', JSON.stringify(allAttempts));
  }, [allAttempts]);

  const handleExport = (result) => {
    setAllAttempts((prev) => [...prev, result]);
  };

  const handleShowReport = () => {
    setReportTimestamp(new Date().toLocaleString());
    setShowReport(true);
  };

  const exportAllToClipboard = () => {
    var outputText = 'Race Date: ' + reportTimestamp;
    outputText += '\n';
    outputText += allAttempts.join('\n');
    navigator.clipboard.writeText(outputText);
    alert('All attempts copied to clipboard!');
  };

  const renderReport = () => (
    <div className="report-modal">
      <h2>Day's Event Report</h2>
      <div
        style={{ fontSize: '0.95rem', color: '#888', marginBottom: '0.5rem' }}
      >
        Generated: {reportTimestamp}
      </div>
      <pre>
        {allAttempts.length
          ? allAttempts.join('\n')
          : 'No attempts recorded yet.'}
      </pre>
      <button
        className="close-report-button"
        onClick={() => setShowReport(false)}
      >
        Close
      </button>
      <SummaryPanel />
    </div>
  );

  const renderStatsReport = () => (
    <div className="report-modal">
      <h2>Day's Event Report</h2>
      <div
        style={{ fontSize: '0.95rem', color: '#888', marginBottom: '0.5rem' }}
      >
        Generated: {reportTimestamp}
      </div>
      <pre>
        {allAttempts.length
          ? allAttempts.join('\n')
          : 'No attempts recorded yet.'}
      </pre>
      <SummaryPanel stats={stats} />
      <button
        className="close-report-button"
        onClick={() => setShowReport(false)}
      >
        Close
      </button>
    </div>
  );

  return (
    <>
      <header className="fixed-header">
        <div className="button-container">
          <button
            className="add-rider-button"
            onClick={() => setRiders([...riders, riders.length])}
            title="Add Rider"
          >
            +
          </button>

          <button
            className="generic-button"
            onClick={handleShowReport}
            title="Show Rider Times Report"
          >
            <i className="fa-solid fa-eye" style={{ marginRight: 6 }}></i>
          </button>
          <button
            className="generic-button"
            onClick={exportAllToClipboard}
            title="Export All"
          >
            <i
              className="fa-solid fa-file-export"
              style={{ marginRight: 6 }}
            ></i>
          </button>
        </div>
        {showReport && renderReport()}
        <input
          type="text"
          value={trackName}
          onChange={(e) => setTrackName(e.target.value)}
          onBlur={() => {
            if (trackName.trim()) {
              addTrack({ id: trackName.trim(), name: trackName.trim() });
            }
          }}
          placeholder="Track Name"
          className="timer-input"
        />
        <button
          className="generic-button stop-all-button"
          onClick={() => setStopSignal((prev) => prev + 1)}
          title="Stop all timers"
        >
          <i className="fa-solid fa-hand" style={{ marginRight: 6 }}></i>
        </button>
        <button
          className="generic-button reset-all-button"
          onClick={() => setResetSignal((prev) => prev + 1)}
          title="Reset all timers"
        >
          <i className="fa-solid fa-stopwatch" style={{ marginRight: 6 }}></i>
        </button>
        <button
          className="generic-button save-all-button"
          onClick={() => setStopSignal((prev) => prev + 1)}
          title="Save all events"
        >
          <i className="fa-solid fa-save" style={{ marginRight: 6 }}></i>
        </button>
      </header>

      <div className="timer-scroll">
        <div className={`timer-grid ${riders.length > 1 ? 'multi' : 'single'}`}>
          {riders.map((id) => (
            <TimerCard
              key={id}
              onExport={handleExport}
              stopSignal={stopSignal}
              resetSignal={resetSignal}
              trackName={trackName}
            />
          ))}
        </div>
      </div>
    </>
  );
};
export default TimerDashboard;
