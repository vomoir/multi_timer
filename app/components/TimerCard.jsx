import { useState, useRef, useEffect } from 'react';
import useTimerStore from '../store/timerStore';

const TimerCard = ({ onExport, stopSignal, resetSignal, trackName }) => {
  const [isRunning, setIsRunning] = useState(false);
  const [elapsed, setElapsed] = useState(0);
  const [hasStopped, setHasStopped] = useState(false);
  const [attempts, setAttempts] = useState([]);
  const [riderName, setRiderName] = useState('');
  const startRef = useRef(null);
  const intervalRef = useRef(null);

  const formatTime = (ms) => {
    const totalSeconds = Math.floor(ms / 1000);
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    const tenths = Math.floor((ms % 1000) / 10);
    const hundredths = Math.floor(ms % 1000);

    return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(
      2,
      '0'
    )}.${hundredths}`;
  };

  // Example: Add a rider
  const addRider = useTimerStore((state) => state.addRider);

  const [timeDisplayClass, setTimeDisplayClass] = useState('');
  const [flipClass, setFlipClass] = useState('');

  const startTimer = () => {
    startRef.current = Date.now() - elapsed;
    intervalRef.current = setInterval(() => {
      setElapsed(Date.now() - startRef.current);
    }, 100);
    setIsRunning(true);
    setHasStopped(false);
  };

  const stopTimer = () => {
    clearInterval(intervalRef.current);
    setIsRunning(false);
    const formattedTime = formatTime(elapsed);
    const attemptNumber = attempts.length + 1;
    const result = `Track: ${trackName || 'Unkown'}, Attempt #${attemptNumber}, ${
      riderName || 'Unnamed Rider'
    }, ${formattedTime}`; // <-- include track name

    const updatedAttempts = [...attempts, result];
    setAttempts(updatedAttempts);
    setHasStopped(true);
    onExport(result); // push to dashboard
  };

  const resetTimer = () => {
    clearInterval(intervalRef.current);
    setElapsed(0);
    setIsRunning(false);
    setHasStopped(false);
  };

  const buttonLabel = isRunning ? 'Stop' : hasStopped ? 'Reset' : 'Go';

  useEffect(() => {
    if (isRunning) {
      setTimeDisplayClass('pulse');
      const timeout = setTimeout(() => setTimeDisplayClass(''), 100);
      return () => clearTimeout(timeout);
    }
  }, [elapsed]);

  useEffect(() => {
    if (isRunning) {
      stopTimer();
    }
    // eslint-disable-next-line
  }, [stopSignal]);

  useEffect(() => {
    if (!isRunning) {
      resetTimer();
    }
    // eslint-disable-next-line
  }, [resetSignal]);

  return (
    <div className="timer-card">
      <input
        type="text"
        value={riderName}
        onChange={(e) => setRiderName(e.target.value)}
        onBlur={() => {
          if (riderName.trim()) {
            addRider({ id: riderName.trim(), name: riderName.trim() });
          }
        }}
        placeholder="Rider Name"
        className="timer-input"
      />

      <div className={`time-display ${timeDisplayClass} ${flipClass}`}>
        {formatTime(elapsed)}
      </div>

      <button
        className="control-button"
        onClick={() => {
          if (isRunning) stopTimer();
          else if (hasStopped) resetTimer();
          else startTimer();
        }}
      >
        <i className="fa-solid fa-stopwatch" style={{ marginRight: 6 }}></i>
        {buttonLabel}
      </button>

      <div className="attempts-log">
        {attempts.map((line, i) => (
          <div key={i}>{line}</div>
        ))}
      </div>
    </div>
  );
};

export default TimerCard;
