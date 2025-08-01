import React, { useEffect, useState } from 'react';
import { candidatesService, yearStatsService } from '../services/firebaseService';
import { localDemoService } from '../services/localDemoService';

const Analytics = () => {
  const [yearStats, setYearStats] = useState(null);
  const [candidates, setCandidates] = useState([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Try Firebase first, fallback to demo mode
    const tryFirebase = async () => {
      try {
        // Subscribe to real-time updates from Firebase
        const unsubscribe = candidatesService.subscribeToCandidates(async (candidates) => {
          setCandidates(candidates);
          
          // Calculate year statistics dynamically
          if (candidates.length > 0) {
            const stats = await yearStatsService.calculateYearStats(candidates);
            setYearStats(stats);
          }
          setIsLoading(false);
        });

        // Cleanup subscription on unmount
        return () => unsubscribe();
      } catch (error) {
        console.log('Firebase not configured, using demo mode for analytics');
        
        // Use local demo service
        const unsubscribe = localDemoService.subscribeToCandidates(async (candidates) => {
          setCandidates(candidates);
          
          // Calculate year statistics for demo data
          if (candidates.length > 0) {
            const stats = calculateYearStats(candidates);
            setYearStats(stats);
          }
          setIsLoading(false);
        });

        return () => unsubscribe();
      }
    };

    tryFirebase();
  }, []);

  // Calculate year statistics for demo data
  const calculateYearStats = (candidates) => {
    const yearStats = {
      1: { count: 0, avgScore: 0, candidates: [] },
      2: { count: 0, avgScore: 0, candidates: [] },
      3: { count: 0, avgScore: 0, candidates: [] },
      4: { count: 0, avgScore: 0, candidates: [] }
    };

    candidates.forEach(candidate => {
      const year = candidate.collegeYear;
      yearStats[year].count++;
      yearStats[year].candidates.push(candidate);
    });

    // Calculate average scores for each year
    Object.keys(yearStats).forEach(year => {
      const candidates = yearStats[year].candidates;
      if (candidates.length > 0) {
        const totalScore = candidates.reduce((sum, c) => sum + c.overallScore, 0);
        yearStats[year].avgScore = Math.round(totalScore / candidates.length);
      }
    });

    return yearStats;
  };

  if (isLoading) {
    return (
      <div className="analytics-container">
        <div className="loading-spinner">
          <div className="spinner"></div>
          <p>Loading analytics...</p>
        </div>
      </div>
    );
  }

  if (!yearStats || candidates.length === 0) {
    return (
      <div className="analytics-container">
        <div className="empty-state">
          <h2>📈 Performance Analytics</h2>
          <p>No data available. Configure Firebase to see analytics.</p>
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

  return (
    <div className="analytics-container">
      <div className="analytics-header">
        <h2>📈 Performance Analytics</h2>
        <p>Year-wise analysis of web development internship candidates</p>
      </div>

      <div className="analytics-grid">
        {/* Year-wise Performance */}
        <div className="analytics-card">
          <h3>🎓 College Year Performance</h3>
          <div className="year-stats">
            {Object.entries(yearStats).map(([year, stats]) => (
              <div key={year} className="year-stat">
                <div className="year-header">
                  <h4>{getYearLabel(parseInt(year))}</h4>
                  <span className="year-count">{stats.count} candidates</span>
                </div>
                <div className="year-score">
                  <div className="score-bar">
                    <div 
                      className="score-fill" 
                      style={{ 
                        width: `${stats.avgScore}%`,
                        backgroundColor: getScoreColor(stats.avgScore)
                      }}
                    ></div>
                  </div>
                  <span className="score-value">{stats.avgScore}% avg score</span>
                </div>
                <div className="year-candidates">
                  {stats.candidates.map(candidate => (
                    <div key={candidate.id} className="candidate-mini">
                      <span className="candidate-rank">#{candidate.rank}</span>
                      <span className="candidate-name">{candidate.name}</span>
                      <span className="candidate-score">{candidate.overallScore}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Skills Distribution */}
        <div className="analytics-card">
          <h3>🎯 Skills Distribution by Year</h3>
          <div className="skills-distribution">
            {Object.entries(yearStats).map(([year, stats]) => {
              if (stats.candidates.length === 0) return null;
              
              const avgSkills = {
                frontend: 0,
                backend: 0,
                database: 0,
                machineLearning: 0,
                devops: 0,
                uiux: 0
              };

              stats.candidates.forEach(candidate => {
                Object.keys(avgSkills).forEach(skill => {
                  avgSkills[skill] += candidate.skills[skill];
                });
              });

              Object.keys(avgSkills).forEach(skill => {
                avgSkills[skill] = Math.round(avgSkills[skill] / stats.candidates.length);
              });

              return (
                <div key={year} className="year-skills">
                  <h4>{getYearLabel(parseInt(year))}</h4>
                  <div className="skills-bars">
                    {Object.entries(avgSkills).map(([skill, score]) => (
                      <div key={skill} className="skill-bar">
                        <span className="skill-name">{skill}</span>
                        <div className="skill-progress">
                          <div 
                            className="skill-fill"
                            style={{ 
                              width: `${score}%`,
                              backgroundColor: getScoreColor(score)
                            }}
                          ></div>
                        </div>
                        <span className="skill-score">{score}%</span>
                      </div>
                    ))}
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Top Performers */}
        <div className="analytics-card">
          <h3>🏆 Top Performers by Category</h3>
          <div className="top-performers">
            <div className="performer-category">
              <h4>🌟 Overall Top 3</h4>
              {candidates.slice(0, 3).map((candidate, index) => (
                <div key={candidate.id} className="performer-item">
                  <span className="performer-rank">#{index + 1}</span>
                  <span className="performer-name">{candidate.name}</span>
                  <span className="performer-year">Year {candidate.collegeYear}</span>
                  <span className="performer-score">{candidate.overallScore}</span>
                </div>
              ))}
            </div>

            <div className="performer-category">
              <h4>📊 Most Projects</h4>
              {[...candidates].sort((a, b) => b.projects - a.projects).slice(0, 3).map((candidate, index) => (
                <div key={candidate.id} className="performer-item">
                  <span className="performer-rank">#{index + 1}</span>
                  <span className="performer-name">{candidate.name}</span>
                  <span className="performer-year">Year {candidate.collegeYear}</span>
                  <span className="performer-score">{candidate.projects} projects</span>
                </div>
              ))}
            </div>

            <div className="performer-category">
              <h4>⭐ GitHub Stars</h4>
              {[...candidates].sort((a, b) => b.githubStars - a.githubStars).slice(0, 3).map((candidate, index) => (
                <div key={candidate.id} className="performer-item">
                  <span className="performer-rank">#{index + 1}</span>
                  <span className="performer-name">{candidate.name}</span>
                  <span className="performer-year">Year {candidate.collegeYear}</span>
                  <span className="performer-score">{candidate.githubStars} ⭐</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics; 