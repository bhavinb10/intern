// frontend/src/components/Dashboard.js
import React, { useEffect, useState } from 'react';
import { candidatesService } from '../services/firebaseService';
import { localDemoService } from '../services/localDemoService';
import { seedDatabase } from '../utils/seedData';

const Dashboard = () => {
  const [candidates, setCandidates] = useState([]);
  const [selectedCandidate, setSelectedCandidate] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [showSeedButton, setShowSeedButton] = useState(false);
  const [useDemoMode, setUseDemoMode] = useState(false);

  useEffect(() => {
    // Try Firebase first, fallback to demo mode
    const tryFirebase = async () => {
      try {
        // Subscribe to real-time updates from Firebase
        const unsubscribe = candidatesService.subscribeToCandidates((candidates) => {
          setCandidates(candidates);
          if (candidates.length > 0 && !selectedCandidate) {
            setSelectedCandidate(candidates[0]); // Show top performer by default
          }
          setIsLoading(false);
          
          // Show seed button if no candidates
          if (candidates.length === 0) {
            setShowSeedButton(true);
          } else {
            setShowSeedButton(false);
          }
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
      } catch (error) {
        console.log('Firebase not configured, using demo mode');
        setUseDemoMode(true);
        
        // Use local demo service
        const unsubscribe = localDemoService.subscribeToCandidates((candidates) => {
          setCandidates(candidates);
          if (candidates.length > 0 && !selectedCandidate) {
            setSelectedCandidate(candidates[0]);
          }
          setIsLoading(false);
          setShowSeedButton(false);
        });

        return () => unsubscribe();
      }
    };

    tryFirebase();
  }, [selectedCandidate]);

  const handleSeedData = async () => {
    setIsLoading(true);
    try {
      if (useDemoMode) {
        // In demo mode, just show existing data
        setShowSeedButton(false);
      } else {
        await seedDatabase();
        setShowSeedButton(false);
      }
    } catch (error) {
      console.error('Error seeding data:', error);
    } finally {
      setIsLoading(false);
    }
  };

  if (isLoading) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  if (candidates.length === 0) {
    return (
      <div className="dashboard-container">
        <div className="empty-state">
          <h2>🎯 Welcome to Web Dev Intern Portal</h2>
          <p>No candidates found. Let's add some sample data to get started!</p>
          
          {showSeedButton && (
            <div className="seed-section">
              <button 
                onClick={handleSeedData}
                className="seed-btn"
                disabled={isLoading}
              >
                {isLoading ? 'Adding Sample Data...' : '🌱 Add Sample Candidates'}
              </button>
              <p className="seed-note">
                This will add 8 sample candidates with different skills and rankings.
              </p>
            </div>
          )}
          
          <div className="setup-info">
            <h3>📋 Setup Instructions:</h3>
            <ol>
              <li>Create a Firebase project at <a href="https://console.firebase.google.com" target="_blank" rel="noopener noreferrer">Firebase Console</a></li>
              <li>Enable Firestore Database</li>
              <li>Update the Firebase config in <code>src/firebase.js</code></li>
              <li>Click "Add Sample Candidates" above</li>
            </ol>
            <div className="demo-notice">
              <p><strong>💡 Demo Mode:</strong> Currently running in demo mode with sample data. Configure Firebase for full functionality.</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!selectedCandidate) {
    return (
      <div className="dashboard-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading candidate data...</p>
        </div>
      </div>
    );
  }

  const getScoreColor = (score) => {
    if (score >= 90) return '#4caf50';
    if (score >= 80) return '#8bc34a';
    if (score >= 70) return '#ffc107';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  const getYearLabel = (year) => {
    const labels = { 1: 'First Year', 2: 'Second Year', 3: 'Third Year', 4: 'Fourth Year' };
    return labels[year] || `Year ${year}`;
  };

  return (
    <div className="dashboard-container">
      <div className="dashboard-header">
        <h2>🎯 Web Development Internship Dashboard</h2>
        <p>Track your progress across all computer science skills</p>
        {useDemoMode && (
          <div className="demo-banner">
            🎭 Demo Mode - Using sample data. Configure Firebase for full functionality.
          </div>
        )}
      </div>

      {/* Candidate Selector */}
      <div className="candidate-selector">
        <h3>👤 Select Candidate</h3>
        <div className="candidate-list">
          {candidates.slice(0, 4).map(candidate => (
            <button
              key={candidate.id}
              className={`candidate-btn ${selectedCandidate.id === candidate.id ? 'active' : ''}`}
              onClick={() => setSelectedCandidate(candidate)}
            >
              <span className="candidate-rank">#{candidate.rank}</span>
              <span className="candidate-name">{candidate.name}</span>
              <span className="candidate-year">Year {candidate.collegeYear}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Selected Candidate Stats */}
      <div className="dashboard-stats">
        <div className="stat-card">
          <h3>Overall Rank</h3>
          <div className="value">#{selectedCandidate.rank}</div>
          <p>Out of {candidates.length} candidates</p>
        </div>
        
        <div className="stat-card">
          <h3>Overall Score</h3>
          <div className="value">{selectedCandidate.overallScore}</div>
          <p>Combined skills & achievements</p>
        </div>

        <div className="stat-card">
          <h3>College Year</h3>
          <div className="value">{getYearLabel(selectedCandidate.collegeYear)}</div>
          <p>Current academic level</p>
        </div>

        <div className="stat-card">
          <h3>Projects</h3>
          <div className="value">{selectedCandidate.projects}</div>
          <p>Completed web development projects</p>
        </div>
      </div>

      {/* Skills Breakdown */}
      <div className="skills-section">
        <h3>🎯 Skills Assessment</h3>
        <div className="skills-grid">
          {Object.entries(selectedCandidate.skills).map(([skill, score]) => (
            <div key={skill} className="skill-card">
              <div className="skill-header">
                <h4>{skill.charAt(0).toUpperCase() + skill.slice(1)}</h4>
                <span className="skill-score">{score}%</span>
              </div>
              <div className="skill-progress">
                <div 
                  className="skill-fill"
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

      {/* Achievements */}
      <div className="rewards-section">
        <h3>🏆 Achievements & Badges</h3>
        <div className="rewards-list">
          {selectedCandidate.rewards.map((reward, idx) => (
            <div 
              key={idx} 
              className={`reward-item ${reward.unlocked ? 'unlocked' : 'locked'}`}
            >
              <div className="reward-icon">
                {reward.unlocked ? "✅" : "🔒"}
              </div>
              <div className="reward-name">{reward.name}</div>
              <div className="reward-status">
                {reward.unlocked ? "Unlocked!" : "Locked"}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* GitHub Stats */}
      <div className="github-section">
        <h3>⭐ GitHub Statistics</h3>
        <div className="github-stats">
          <div className="github-stat">
            <span className="stat-icon">⭐</span>
            <span className="stat-value">{selectedCandidate.githubStars}</span>
            <span className="stat-label">GitHub Stars</span>
          </div>
          <div className="github-stat">
            <span className="stat-icon">📊</span>
            <span className="stat-value">{selectedCandidate.projects}</span>
            <span className="stat-label">Projects</span>
          </div>
          <div className="github-stat">
            <span className="stat-icon">🎯</span>
            <span className="stat-value">{selectedCandidate.overallScore}</span>
            <span className="stat-label">Total Score</span>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;