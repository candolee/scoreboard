import { useState } from 'react';
import './index.css';

// SVG Icons
const Icons = {
  Plus: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="5" x2="12" y2="19"></line><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
  Minus: () => <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="5" y1="12" x2="19" y2="12"></line></svg>,
  Trash: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"></path><line x1="10" y1="11" x2="10" y2="17"></line><line x1="14" y1="11" x2="14" y2="17"></line></svg>,
  Shuttlecock: () => <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M12 2C7 2 3 7 3 12c0 2.5 1 4.5 2 6l7 4 7-4c1-1.5 2-3.5 2-6 0-5-4-10-9-10z"></path><path d="M12 2v10"></path><path d="M3 12h18"></path><path d="M12 12l4 8"></path><path d="M12 12l-4 8"></path></svg>
};

function App() {
  const [teamA, setTeamA] = useState({
    id: 'A',
    name: 'TEAM A',
    score: 0,
    setScore: 0,
    players: [{ id: 1, name: 'Player 1' }]
  });

  const [teamB, setTeamB] = useState({
    id: 'B',
    name: 'TEAM B',
    score: 0,
    setScore: 0,
    players: [{ id: 1, name: 'Player 1' }]
  });

  const [servingTeam, setServingTeam] = useState('A');

  // Team Updates
  const updateTeamName = (teamId, newName) => {
    if (teamId === 'A') setTeamA({ ...teamA, name: newName });
    else setTeamB({ ...teamB, name: newName });
  };

  const updateScore = (teamId, delta) => {
    if (teamId === 'A') {
      const newScore = Math.max(0, teamA.score + delta);
      setTeamA({ ...teamA, score: newScore });
    } else {
      const newScore = Math.max(0, teamB.score + delta);
      setTeamB({ ...teamB, score: newScore });
    }
  };

  const updateSetScore = (teamId, delta) => {
    if (teamId === 'A') {
      const newSet = Math.max(0, teamA.setScore + delta);
      setTeamA({ ...teamA, setScore: newSet });
    } else {
      const newSet = Math.max(0, teamB.setScore + delta);
      setTeamB({ ...teamB, setScore: newSet });
    }
  };

  // Player Updates
  const addPlayer = (teamId) => {
    const newPlayer = { id: Date.now(), name: 'New Player' };
    if (teamId === 'A') {
      setTeamA({ ...teamA, players: [...teamA.players, newPlayer] });
    } else {
      setTeamB({ ...teamB, players: [...teamB.players, newPlayer] });
    }
  };

  const updatePlayer = (teamId, playerId, newName) => {
    if (teamId === 'A') {
      setTeamA({
        ...teamA,
        players: teamA.players.map(p => p.id === playerId ? { ...p, name: newName } : p)
      });
    } else {
      setTeamB({
        ...teamB,
        players: teamB.players.map(p => p.id === playerId ? { ...p, name: newName } : p)
      });
    }
  };

  const removePlayer = (teamId, playerId) => {
    if (teamId === 'A') {
      setTeamA({ ...teamA, players: teamA.players.filter(p => p.id !== playerId) });
    } else {
      setTeamB({ ...teamB, players: teamB.players.filter(p => p.id !== playerId) });
    }
  };

  const renderTeamCard = (team, isTeamA) => {
    const teamClass = isTeamA ? 'team-a' : 'team-b';
    
    return (
      <div className={`team-card ${teamClass}`}>
        <div className="team-top-row" style={{ flexDirection: isTeamA ? 'row' : 'row-reverse' }}>
          <div className="team-name-section">
            <input
              type="text"
              className="team-name-input"
              value={team.name}
              onChange={(e) => updateTeamName(team.id, e.target.value)}
              style={{ textAlign: isTeamA ? 'left' : 'right' }}
            />
            <div 
              className={`serving-indicator ${servingTeam === team.id ? 'active' : ''}`}
              onClick={() => setServingTeam(team.id)}
              style={{ alignSelf: isTeamA ? 'flex-start' : 'flex-end' }}
              title="클릭하여 서브권 가져오기"
            >
              <Icons.Shuttlecock />
              {servingTeam === team.id ? 'Serving' : 'Service'}
            </div>
          </div>

          <div className="players-section-mini">
            <div className="player-list-mini">
              {team.players.map((player) => (
                <div key={player.id} className="player-item-mini" style={{ flexDirection: isTeamA ? 'row' : 'row-reverse' }}>
                  <input
                    className="player-input-mini"
                    style={{ textAlign: isTeamA ? 'left' : 'right' }}
                    value={player.name}
                    onChange={(e) => updatePlayer(team.id, player.id, e.target.value)}
                  />
                  <button 
                    className="remove-btn-mini" 
                    onClick={() => removePlayer(team.id, player.id)}
                    title="선수 삭제"
                  >
                    <Icons.Trash />
                  </button>
                </div>
              ))}
            </div>
            <button className="add-player-btn-mini" onClick={() => addPlayer(team.id)}>
              + Player
            </button>
          </div>
        </div>

        <div className="score-display">
          <div className="main-score">
            {team.score}
          </div>

          <div className="score-controls">
            <button className="control-btn" onClick={() => updateScore(team.id, -1)}>
              <Icons.Minus />
            </button>
            <button className="control-btn" onClick={() => updateScore(team.id, 1)}>
              <Icons.Plus />
            </button>
          </div>
        </div>
      </div>
    );
  };

  return (
    <div className="app-container">
      <div className="top-bar-container">
        <header className="title-header">
          <h1>Badminton Scoreboard</h1>
        </header>
        
        <div className="global-set-score">
          <div className="set-controls">
            <button className="set-btn" onClick={() => updateSetScore('A', -1)}><Icons.Minus /></button>
            <span className="set-number team-a-set">{teamA.setScore}</span>
            <button className="set-btn" onClick={() => updateSetScore('A', 1)}><Icons.Plus /></button>
          </div>
          <div className="set-label">SETS</div>
          <div className="set-controls">
            <button className="set-btn" onClick={() => updateSetScore('B', -1)}><Icons.Minus /></button>
            <span className="set-number team-b-set">{teamB.setScore}</span>
            <button className="set-btn" onClick={() => updateSetScore('B', 1)}><Icons.Plus /></button>
          </div>
        </div>
      </div>

      <main className="scoreboard-container">
        {renderTeamCard(teamA, true)}
        {renderTeamCard(teamB, false)}
      </main>
    </div>
  );
}

export default App;
