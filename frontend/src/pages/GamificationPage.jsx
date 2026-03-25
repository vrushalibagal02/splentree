import React, { useState, useEffect, useRef } from 'react';
import './GamificationPage.css';
import gamificationService from '../services/gamificationService.js';

/**
 * Gamification Page Component
 * Displays user's points, levels, badges, and achievements with gaming features
 */
function GamificationPage() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [userStats, setUserStats] = useState(null);
  const [streak, setStreak] = useState(null);
  const [leaderboard, setLeaderboard] = useState([]);
  const [badges, setBadges] = useState([]);
  const [loading, setLoading] = useState(true);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [difficulty, setDifficulty] = useState('normal');
  const audioRef = useRef(null);
  const clickSoundRef = useRef(null);

  // Sound effects
  const playSound = (soundType) => {
    if (!soundEnabled) return;

    switch (soundType) {
      case 'click':
        if (clickSoundRef.current) {
          clickSoundRef.current.currentTime = 0;
          clickSoundRef.current.play().catch(() => {});
        }
        break;
      case 'levelUp':
        // Play level up sound
        break;
      default:
        break;
    }
  };

  // Load data on component mount
  useEffect(() => {
    loadGamificationData();
  }, []);

  const loadGamificationData = async () => {
    try {
      setLoading(true);
      const [stats, streakData, leaderboardData, badgesData] = await Promise.all([
        gamificationService.getPointsAndLevel(),
        gamificationService.getStreak(),
        gamificationService.getLeaderboard(),
        gamificationService.getUserBadges(),
      ]);

      setUserStats(stats);
      setStreak(streakData);
      setLeaderboard(leaderboardData);
      setBadges(badgesData);
    } catch (error) {
      console.error('Error loading gamification data:', error);
      // Fallback to sample data
      setUserStats({
        totalPoints: 2450,
        currentLevel: 5,
        currentXP: 750,
        xpToNextLevel: 250,
      });
      setStreak({ current: 26, longest: 45 });
      setLeaderboard([
        { rank: 1, name: 'You', points: 2450, level: 5 },
        { rank: 2, name: 'John Doe', points: 2380, level: 5 },
        { rank: 3, name: 'Jane Smith', points: 2100, level: 4 },
        { rank: 4, name: 'Mike Johnson', points: 1950, level: 4 },
        { rank: 5, name: 'Sarah Williams', points: 1800, level: 4 },
      ]);
      setBadges([]);
    } finally {
      setLoading(false);
    }
  };

  // Sample badges data (will be replaced with real data)
  const sampleBadges = [
    { id: 1, name: 'First Expense', description: 'Logged your first expense', earned: true, date: '2024-01-15', icon: '💰', rarity: 'Common' },
    { id: 2, name: 'Budget Master', description: 'Stayed under budget for a month', earned: true, date: '2024-02-20', icon: '👑', rarity: 'Rare' },
    { id: 3, name: 'Saver', description: 'Save $1000 in a month', earned: false, progress: '45%', icon: '💸', rarity: 'Uncommon' },
    { id: 4, name: 'Expense Tracker', description: 'Log 100 expenses', earned: false, progress: '62%', icon: '📊', rarity: 'Common' },
    { id: 5, name: 'Consistent', description: 'Log expenses 30 days in a row', earned: false, progress: '87%', icon: '🔥', rarity: 'Epic' },
    { id: 6, name: 'Millionaire', description: 'Track expenses worth $1,000,000', earned: false, progress: '3%', icon: '💎', rarity: 'Legendary' },
  ];

  const handleTabChange = (tab) => {
    playSound('click');
    setActiveTab(tab);
  };

  const toggleSound = () => {
    setSoundEnabled(!soundEnabled);
    if (!soundEnabled && audioRef.current) {
      audioRef.current.play().catch(() => {});
    } else if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const getLevelInfo = (level) => {
    const levels = [
      { name: 'Novice', color: '#8B5CF6', multiplier: 1 },
      { name: 'Apprentice', color: '#3B82F6', multiplier: 1.2 },
      { name: 'Expert', color: '#10B981', multiplier: 1.5 },
      { name: 'Master', color: '#F59E0B', multiplier: 2 },
      { name: 'Legend', color: '#EF4444', multiplier: 2.5 },
    ];
    return levels[Math.min(level - 1, levels.length - 1)];
  };

  if (loading) {
    return (
      <div className="gamification-page">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading your gaming stats...</p>
        </div>
      </div>
    );
  }

  const levelInfo = getLevelInfo(userStats?.currentLevel || 1);
  const progressPercent = userStats ? (userStats.currentXP / (userStats.currentXP + userStats.xpToNextLevel)) * 100 : 0;

  return (
    <div className="gamification-page">
      {/* Background Music */}
      <audio ref={audioRef} loop preload="none">
        <source src="/sounds/background-music.mp3" type="audio/mpeg" />
      </audio>

      {/* Click Sound */}
      <audio ref={clickSoundRef} preload="none">
        <source src="/sounds/click.mp3" type="audio/mpeg" />
      </audio>

      {/* Sound Toggle */}
      <button className="sound-toggle" onClick={toggleSound}>
        {soundEnabled ? '🔊' : '🔇'}
      </button>

      <div className="game-header">
        <h1 className="game-title">🎮 Expense Quest</h1>
        <div className="level-badge" style={{ backgroundColor: levelInfo.color }}>
          Level {userStats?.currentLevel || 1}: {levelInfo.name}
        </div>
      </div>

      {/* User Stats Dashboard */}
      <div className="user-stats">
        <div className="stat-card level-card">
          <div className="card-icon">⭐</div>
          <h3>Current Level</h3>
          <p className="level-display">{userStats?.currentLevel || 1}</p>
          <div className="progress-bar">
            <div className="progress" style={{ width: `${progressPercent}%` }}></div>
          </div>
          <p className="progress-text">{userStats?.currentXP || 0} / {(userStats?.currentXP || 0) + (userStats?.xpToNextLevel || 1000)} XP</p>
        </div>

        <div className="stat-card points-card">
          <div className="card-icon">💎</div>
          <h3>Total Points</h3>
          <p className="points-display">{(userStats?.totalPoints || 0).toLocaleString()}</p>
          <p className="points-info">+{Math.floor((userStats?.totalPoints || 0) * 0.1)} this month</p>
        </div>

        <div className="stat-card badges-card">
          <div className="card-icon">🏆</div>
          <h3>Badges Earned</h3>
          <p className="badges-display">{sampleBadges.filter(b => b.earned).length} / {sampleBadges.length}</p>
          <p className="badges-info">{Math.round((sampleBadges.filter(b => b.earned).length / sampleBadges.length) * 100)}% completion</p>
        </div>

        <div className="stat-card streak-card">
          <div className="card-icon">🔥</div>
          <h3>Current Streak</h3>
          <p className="streak-display">{streak?.current || 0} days</p>
          <p className="streak-info">Longest: {streak?.longest || 0} days</p>
        </div>
      </div>

      {/* Difficulty Selector */}
      <div className="difficulty-selector">
        <h3>🎯 Difficulty Level</h3>
        <div className="difficulty-buttons">
          {['easy', 'normal', 'hard', 'expert'].map((diff) => (
            <button
              key={diff}
              className={`difficulty-btn ${difficulty === diff ? 'active' : ''}`}
              onClick={() => {
                playSound('click');
                setDifficulty(diff);
              }}
            >
              {diff.charAt(0).toUpperCase() + diff.slice(1)}
            </button>
          ))}
        </div>
        <p className="difficulty-info">
          {difficulty === 'easy' && '🟢 Earn 1.5x points, relaxed challenges'}
          {difficulty === 'normal' && '🟡 Standard point rewards and challenges'}
          {difficulty === 'hard' && '🟠 Earn 2x points, tougher challenges'}
          {difficulty === 'expert' && '🔴 Earn 3x points, extreme challenges'}
        </p>
      </div>

      {/* Tabs */}
      <div className="tabs">
        {[
          { id: 'dashboard', label: 'Dashboard', icon: '📊' },
          { id: 'badges', label: 'Badges & Achievements', icon: '🏅' },
          { id: 'leaderboard', label: 'Leaderboard', icon: '🏆' },
          { id: 'challenges', label: 'Daily Challenges', icon: '🎯' },
        ].map((tab) => (
          <button
            key={tab.id}
            className={`tab-btn ${activeTab === tab.id ? 'active' : ''}`}
            onClick={() => handleTabChange(tab.id)}
          >
            <span className="tab-icon">{tab.icon}</span>
            {tab.label}
          </button>
        ))}
      </div>

      {/* Tab Content */}
      {activeTab === 'dashboard' && (
        <div className="dashboard-content">
          <div className="dashboard-grid">
            <div className="dashboard-card recent-achievements">
              <h3>🎉 Recent Achievements</h3>
              <div className="achievement-list">
                {sampleBadges.filter(b => b.earned).slice(0, 3).map((badge) => (
                  <div key={badge.id} className="achievement-item">
                    <span className="achievement-icon">{badge.icon}</span>
                    <div>
                      <p className="achievement-name">{badge.name}</p>
                      <p className="achievement-date">Earned {badge.date}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="dashboard-card level-progress">
              <h3>📈 Level Progress</h3>
              <div className="level-progress-chart">
                <div className="level-bar">
                  <div className="level-fill" style={{ width: `${progressPercent}%` }}></div>
                </div>
                <div className="level-milestones">
                  {[1, 2, 3, 4, 5].map((level) => (
                    <div
                      key={level}
                      className={`milestone ${userStats?.currentLevel >= level ? 'achieved' : ''}`}
                      style={{ left: `${(level - 1) * 25}%` }}
                    >
                      {level}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="dashboard-card quick-stats">
              <h3>⚡ Quick Stats</h3>
              <div className="quick-stats-grid">
                <div className="quick-stat">
                  <span className="stat-icon">💰</span>
                  <div>
                    <p className="stat-value">$2,450</p>
                    <p className="stat-label">Money Tracked</p>
                  </div>
                </div>
                <div className="quick-stat">
                  <span className="stat-icon">📅</span>
                  <div>
                    <p className="stat-value">127</p>
                    <p className="stat-label">Days Active</p>
                  </div>
                </div>
                <div className="quick-stat">
                  <span className="stat-icon">🎯</span>
                  <div>
                    <p className="stat-value">89%</p>
                    <p className="stat-label">Goal Completion</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {activeTab === 'badges' && (
        <div className="badges-container">
          <div className="badges-grid">
            {sampleBadges.map((badge) => (
              <div
                key={badge.id}
                className={`badge-card ${badge.earned ? 'earned' : ''} rarity-${badge.rarity.toLowerCase()}`}
                onClick={() => playSound('click')}
              >
                <div className="badge-icon">{badge.icon}</div>
                <div className="badge-rarity">{badge.rarity}</div>
                <h3>{badge.name}</h3>
                <p>{badge.description}</p>
                {badge.earned ? (
                  <p className="earned-date">Earned: {badge.date}</p>
                ) : (
                  <div className="badge-progress">
                    <div className="progress-bar">
                      <div className="progress" style={{ width: badge.progress }}></div>
                    </div>
                    <p className="progress-text">{badge.progress}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      )}

      {activeTab === 'leaderboard' && (
        <div className="leaderboard-container">
          <div className="leaderboard-header">
            <h3>🏆 Global Leaderboard</h3>
            <p>See how you rank against other players!</p>
          </div>
          <table className="leaderboard-table">
            <thead>
              <tr>
                <th>Rank</th>
                <th>Player</th>
                <th>Level</th>
                <th>Points</th>
                <th>Badge</th>
              </tr>
            </thead>
            <tbody>
              {leaderboard.map((player) => (
                <tr key={player.rank} className={player.rank === 1 ? 'current-user' : ''}>
                  <td className="rank">
                    {player.rank <= 3 ? ['🥇', '🥈', '🥉'][player.rank - 1] : `#${player.rank}`}
                  </td>
                  <td className="player-name">
                    {player.name}
                    {player.rank === 1 && <span className="crown">👑</span>}
                  </td>
                  <td>Level {player.level}</td>
                  <td>{player.points.toLocaleString()}</td>
                  <td>
                    <span className="rank-badge">
                      {player.rank === 1 ? 'Legend' : player.rank <= 5 ? 'Master' : player.rank <= 10 ? 'Expert' : 'Apprentice'}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {activeTab === 'challenges' && (
        <div className="challenges-container">
          <h3>🎯 Daily Challenges</h3>
          <div className="challenges-grid">
            {[
              { id: 1, title: 'Log 3 Expenses', reward: 50, progress: 2, total: 3, completed: false },
              { id: 2, title: 'Stay Under Budget', reward: 100, progress: 1, total: 1, completed: true },
              { id: 3, title: 'Save $50 Today', reward: 75, progress: 25, total: 50, completed: false },
              { id: 4, title: 'Track 5 Categories', reward: 60, progress: 3, total: 5, completed: false },
            ].map((challenge) => (
              <div key={challenge.id} className={`challenge-card ${challenge.completed ? 'completed' : ''}`}>
                <div className="challenge-header">
                  <h4>{challenge.title}</h4>
                  <span className="reward">+{challenge.reward} XP</span>
                </div>
                <div className="challenge-progress">
                  <div className="progress-bar">
                    <div
                      className="progress"
                      style={{ width: `${(challenge.progress / challenge.total) * 100}%` }}
                    ></div>
                  </div>
                  <p className="progress-text">{challenge.progress} / {challenge.total}</p>
                </div>
                {challenge.completed && <div className="completed-badge">✅ Completed!</div>}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

export default GamificationPage;
