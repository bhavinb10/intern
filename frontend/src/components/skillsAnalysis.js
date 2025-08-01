import React, { useEffect, useState } from 'react';
import { candidatesService, skillsAnalysisService } from '../services/firebaseService';
import { localDemoService } from '../services/localDemoService';

const SkillsAnalysis = () => {
  const [skillsAnalysis, setSkillsAnalysis] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Try Firebase first, fallback to demo mode
    const tryFirebase = async () => {
      try {
        // Subscribe to real-time updates from Firebase
        const unsubscribe = candidatesService.subscribeToCandidates(async (candidates) => {
          setCandidates(candidates);
          
          // Calculate skills analysis dynamically
          if (candidates.length > 0) {
            const analysis = await skillsAnalysisService.calculateSkillsAnalysis(candidates);
            setSkillsAnalysis(analysis);
          }
          setIsLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
      } catch (error) {
        console.log('Firebase not configured, using demo mode for skills analysis');
        
        // Use local demo service
        const unsubscribe = localDemoService.subscribeToCandidates(async (candidates) => {
          setCandidates(candidates);
          
          // Calculate skills analysis for demo data
          if (candidates.length > 0) {
            const analysis = calculateSkillsAnalysis(candidates);
            setSkillsAnalysis(analysis);
          }
          setIsLoading(false);
        });

        return () => unsubscribe();
      }
    };

    tryFirebase();
  }, []);

  // Calculate skills analysis for demo data
  const calculateSkillsAnalysis = (candidates) => {
    const skillsAnalysis = {
      frontend: { avg: 0, top: [] },
      backend: { avg: 0, top: [] },
      database: { avg: 0, top: [] },
      machineLearning: { avg: 0, top: [] },
      devops: { avg: 0, top: [] },
      uiux: { avg: 0, top: [] }
    };

    const skillNames = Object.keys(skillsAnalysis);
    
    skillNames.forEach(skill => {
      const scores = candidates.map(c => c.skills[skill]);
      const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
      skillsAnalysis[skill].avg = Math.round(avg);
      skillsAnalysis[skill].top = candidates
        .sort((a, b) => b.skills[skill] - a.skills[skill])
        .slice(0, 3)
        .map(c => ({ name: c.name, score: c.skills[skill] }));
    });

    return skillsAnalysis;
  };

  if (isLoading) {
    return (
      <div className="skills-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading skills analysis...</p>
        </div>
      </div>
    );
  }

  if (!skillsAnalysis || candidates.length === 0) {
    return (
      <div className="skills-container">
        <div className="empty-state">
          <h2>🎯 Skills Analysis</h2>
          <p>No data available. Configure Firebase to see skills analysis.</p>
          <div className="demo-notice">
            <p><strong>💡 Demo Mode:</strong> Currently showing sample data. Configure Firebase for full functionality.</p>
          </div>
        </div>
      </div>
    );
  }

  const getSkillIcon = (skill) => {
    const icons = {
      frontend: '🎨',
      backend: '⚙️',
      database: '🗄️',
      machineLearning: '🤖',
      devops: '🚀',
      uiux: '🎯'
    };
    return icons[skill] || '💻';
  };

  const getSkillColor = (skill) => {
    const colors = {
      frontend: '#ff6b6b',
      backend: '#4ecdc4',
      database: '#45b7d1',
      machineLearning: '#96ceb4',
      devops: '#feca57',
      uiux: '#ff9ff3'
    };
    return colors[skill] || '#667eea';
  };

  const getScoreColor = (score) => {
    if (score >= 90) return '#4caf50';
    if (score >= 80) return '#8bc34a';
    if (score >= 70) return '#ffc107';
    if (score >= 60) return '#ff9800';
    return '#f44336';
  };

  const skillLabels = {
    frontend: 'Frontend Development',
    backend: 'Backend Development',
    database: 'Database Management',
    machineLearning: 'Machine Learning',
    devops: 'DevOps & Deployment',
    uiux: 'UI/UX Design'
  };

  return (
    <div className="skills-container">
      <div className="skills-header">
        <h2>🎯 Skills Analysis</h2>
        <p>Detailed breakdown of web development and computer science skills</p>
      </div>

      <div className="skills-grid">
        {/* Overall Skills Overview */}
        <div className="skills-card">
          <h3>📊 Overall Skills Overview</h3>
          <div className="skills-overview">
            {Object.entries(skillsAnalysis).map(([skill, data]) => (
              <div key={skill} className="skill-overview-item">
                <div className="skill-header">
                  <span className="skill-icon">{getSkillIcon(skill)}</span>
                  <span className="skill-name">{skillLabels[skill]}</span>
                  <span className="skill-avg">{data.avg}% avg</span>
                </div>
                <div className="skill-progress-bar">
                  <div 
                    className="skill-progress-fill"
                    style={{ 
                      width: `${data.avg}%`,
                      backgroundColor: getSkillColor(skill)
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Top Performers by Skill */}
        <div className="skills-card">
          <h3>🏆 Top Performers by Skill</h3>
          <div className="skill-leaders">
            {Object.entries(skillsAnalysis).map(([skill, data]) => (
              <div key={skill} className="skill-leader-section">
                <h4>
                  <span className="skill-icon">{getSkillIcon(skill)}</span>
                  {skillLabels[skill]}
                </h4>
                <div className="skill-leaders-list">
                  {data.top.map((leader, index) => (
                    <div key={index} className="skill-leader-item">
                      <span className="leader-rank">#{index + 1}</span>
                      <span className="leader-name">{leader.name}</span>
                      <span 
                        className="leader-score"
                        style={{ color: getScoreColor(leader.score) }}
                      >
                        {leader.score}%
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Individual Candidate Skills */}
        <div className="skills-card">
          <h3>👥 Individual Candidate Skills</h3>
          <div className="candidate-skills">
            {candidates.slice(0, 6).map(candidate => (
              <div key={candidate.id} className="candidate-skill-card">
                <div className="candidate-header">
                  <h4>{candidate.name}</h4>
                  <span className="candidate-year">Year {candidate.collegeYear}</span>
                  <span className="candidate-rank">Rank #{candidate.rank}</span>
                </div>
                <div className="candidate-skills-grid">
                  {Object.entries(candidate.skills).map(([skill, score]) => (
                    <div key={skill} className="candidate-skill">
                      <span className="skill-label">{skill}</span>
                      <div className="skill-bar">
                        <div 
                          className="skill-fill"
                          style={{ 
                            width: `${score}%`,
                            backgroundColor: getScoreColor(score)
                          }}
                        ></div>
                      </div>
                      <span className="skill-value">{score}%</span>
                    </div>
                  ))}
                </div>
                <div className="candidate-stats">
                  <span className="stat-item">
                    📊 {candidate.projects} projects
                  </span>
                  <span className="stat-item">
                    ⭐ {candidate.githubStars} stars
                  </span>
                  <span className="stat-item">
                    🎯 {candidate.overallScore} total
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Comparison */}
        <div className="skills-card">
          <h3>📈 Skills Comparison Matrix</h3>
          <div className="skills-matrix">
            <div className="matrix-header">
              <span className="matrix-label">Candidate</span>
              {Object.keys(skillsAnalysis).map(skill => (
                <span key={skill} className="matrix-skill">
                  {getSkillIcon(skill)} {skill}
                </span>
              ))}
            </div>
            {candidates.slice(0, 8).map(candidate => (
              <div key={candidate.id} className="matrix-row">
                <span className="matrix-name">{candidate.name}</span>
                {Object.keys(skillsAnalysis).map(skill => (
                  <span 
                    key={skill} 
                    className="matrix-score"
                    style={{ 
                      backgroundColor: getScoreColor(candidate.skills[skill]),
                      color: candidate.skills[skill] > 80 ? 'white' : 'black'
                    }}
                  >
                    {candidate.skills[skill]}%
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SkillsAnalysis; 