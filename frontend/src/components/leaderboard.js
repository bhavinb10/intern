// frontend/src/components/Leaderboard.js
import React, { useEffect, useState } from 'react';
import { candidatesService } from '../services/firebaseService';
import { localDemoService } from '../services/localDemoService';

const Leaderboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Try Firebase first, fallback to demo mode
    const tryFirebase = async () => {
      try {
        // Subscribe to real-time updates from Firebase
        const unsubscribe = candidatesService.subscribeToCandidates((candidates) => {
          setCandidates(candidates);
          setIsLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
      } catch (error) {
        console.log('Firebase not configured, using demo mode for leaderboard');
        
        // Use local demo service
        const unsubscribe = localDemoService.subscribeToCandidates((candidates) => {
          setCandidates(candidates);
          setIsLoading(false);
        });

        return () => unsubscribe();
      }
    };

    tryFirebase();
  }, []);

  if (isLoading) {
    return (
      <div className="leaderboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading leaderboard...</p>
        </div>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="leaderboard-container">
        <div className="empty-state">
          <h2>🏆 Web Development Internship Rankings</h2>
          <p>No candidates found. Configure Firebase to add real data.</p>
          <div className="demo-notice">
            <p><strong>💡 Demo Mode:</strong> Currently showing sample data. Configure Firebase for full functionality.</p>
          </div>
        </div>
      </div>
    );
  }

  const getYearLabel = (year) => {
    const labels = { 1: 'First Year', 2: 'Second Year', 3: 'Third Year', 4: 'Fourth Year' };
    return labels[year] || `Year ${year}`;
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#4caf50';
    if (score >= 80) return '#8bc34a';
    if (score >= 70) return '#ffc107';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  const getTopSkill = (skills) => {
    const skillEntries = Object.entries(skills);
    const topSkill = skillEntries.reduce((a, b) => a[1] > b[1] ? a : b);
    return { name: topSkill[0], score: topSkill[1] };
  };

  return (
    <div className="leaderboard-container">
      <div className="leaderboard-header">
        <h2>🏆 Web Development Internship Rankings</h2>
        <p>Comprehensive ranking based on skills, projects, and achievements</p>
      </div>

      <div className="leaderboard-list">
        {candidates.map((candidate, index) => {
          const topSkill = getTopSkill(candidate.skills);
          const medal = index < 3 ? ['🥇', '🥈', '🥉'][index] : `#${candidate.rank}`;
          
          return (
            <div key={candidate.id} className="leaderboard-item">
              <div className="leaderboard-rank">
                <span className="rank-medal">{medal}</span>
              </div>
              
              <div className="leaderboard-info">
                <div className="candidate-name">{candidate.name}</div>
                <div className="candidate-details">
                  <span className="year-badge">{getYearLabel(candidate.collegeYear)}</span>
                  <span className="top-skill">Top: {topSkill.name} ({topSkill.score}%)</span>
                </div>
              </div>
              
              <div className="leaderboard-stats">
                <div className="stat-group">
                  <span className="stat-label">Overall Score</span>
                  <span 
                    className="stat-value"
                    style={{ color: getScoreColor(candidate.overallScore) }}
                  >
                    {candidate.overallScore}
                  </span>
                </div>
                
                <div className="stat-group">
                  <span className="stat-label">Projects</span>
                  <span className="stat-value">{candidate.projects}</span>
                </div>
                
                <div className="stat-group">
                  <span className="stat-label">GitHub Stars</span>
                  <span className="stat-value">⭐ {candidate.githubStars}</span>
                </div>
              </div>
              
              <div className="leaderboard-skills">
                <div className="skills-mini">
                  {Object.entries(candidate.skills).map(([skill, score]) => (
                    <div key={skill} className="skill-mini">
                      <span className="skill-name">{skill}</span>
                      <div className="skill-mini-bar">
                        <div 
                          className="skill-mini-fill"
                          style={{ 
                            width: `${score}%`,
                            backgroundColor: getScoreColor(score)
                          }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Summary Statistics */}
      <div className="leaderboard-summary">
        <h3>📊 Leaderboard Summary</h3>
        <div className="summary-stats">
          <div className="summary-stat">
            <span className="summary-icon">👥</span>
            <span className="summary-value">{candidates.length}</span>
            <span className="summary-label">Total Candidates</span>
          </div>
          
          <div className="summary-stat">
            <span className="summary-icon">🎯</span>
            <span className="summary-value">
              {Math.round(candidates.reduce((sum, c) => sum + c.overallScore, 0) / candidates.length)}
            </span>
            <span className="summary-label">Average Score</span>
          </div>
          
          <div className="summary-stat">
            <span className="summary-icon">📊</span>
            <span className="summary-value">
              {Math.round(candidates.reduce((sum, c) => sum + c.projects, 0) / candidates.length)}
            </span>
            <span className="summary-label">Avg Projects</span>
          </div>
          
          <div className="summary-stat">
            <span className="summary-icon">⭐</span>
            <span className="summary-value">
              {Math.round(candidates.reduce((sum, c) => sum + c.githubStars, 0) / candidates.length)}
            </span>
            <span className="summary-label">Avg GitHub Stars</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;