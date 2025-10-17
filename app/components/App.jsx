import TimerDashboard from './TimerDashboard';
import './styles.css'; // or whatever your stylesheet is named

function App() {
  return (
    <main
      style={{
        padding: '16px',
        minHeight: '100vh',
        minwidth: '100vw',
        width: '100%',
        background: '#f5f5f7',
        border: '1px solid red',
      }}
    >
      <TimerDashboard />
    </main>
  );
}

export default App;
