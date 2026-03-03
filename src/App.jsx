import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [homeScore, setHomeScore] = useState(117);
  const [awayScore, setAwayScore] = useState(116);
  const [logs, setLogs] = useState([
    { id: 1, text: "Game started", time: "12:00" },
    { id: 2, text: "Lakers win tip-off", time: "11:58" }
  ]);
  const [activeAnim, setActiveAnim] = useState(null);

  const playOptions = [
    { text: "3-Pointer Made - L. James", team: "home", pts: 3 },
    { text: "Slam Dunk - A. Davis", team: "home", pts: 2 },
    { text: "Jump Shot - S. Curry", team: "away", pts: 2 },
    { text: "Free Throw Made - K. Thompson", team: "away", pts: 1 },
    { text: "Fast Break Layup - D. Green", team: "away", pts: 2 }
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      const play = playOptions[Math.floor(Math.random() * playOptions.length)];
      const timestamp = new Date().toLocaleTimeString([], { minute: '2-digit', second: '2-digit' });

      if (play.team === "home") {
        setHomeScore(prev => prev + play.pts);
        setActiveAnim("home");
      } else {
        setAwayScore(prev => prev + play.pts);
        setActiveAnim("away");
      }

      // Add new play to the top of the log
      setLogs(prev => [{ id: Date.now(), text: play.text, time: timestamp }, ...prev].slice(0, 5));
      
      setTimeout(() => setActiveAnim(null), 500);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="dashboard-container">
      <div className="match-card">
        <div className="card-header">
          <span className="league-info">NBA • FINALS</span>
          <div className="live-status">
            <div className="pulse-dot"></div>
            <span>LIVE</span>
          </div>
        </div>

        <div className="main-scoreboard">
          <div className="team">
            <div className="team-icon lakers"></div>
            <h2 className={`score-val ${activeAnim === 'home' ? 'pop' : ''}`}>{homeScore}</h2>
            <p className="team-label">LAKERS</p>
          </div>

          <div className="divider">VS</div>

          <div className="team">
            <div className="team-icon warriors"></div>
            <h2 className={`score-val ${activeAnim === 'away' ? 'pop' : ''}`}>{awayScore}</h2>
            <p className="team-label">WARRIORS</p>
          </div>
        </div>

        <div className="log-section">
          <h3>LIVE PLAY-BY-PLAY</h3>
          <div className="log-list">
            {logs.map(log => (
              <div key={log.id} className="log-item fade-in">
                <span className="log-time">{log.time}</span>
                <span className="log-text">{log.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default App;