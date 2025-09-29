import TimerCard from './TimerCard';

const TimerGrid = ({ timers }) => (
  <div className="timer-grid">
    <TimerCard key={index} timer={timer} />
  </div>
);

export default TimerGrid;
