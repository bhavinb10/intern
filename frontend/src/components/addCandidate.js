import React, { useState } from 'react';
import { candidatesService } from '../services/firebaseService';
import { localDemoService } from '../services/localDemoService';

const AddCandidate = ({ onCandidateAdded }) => {
  const [formData, setFormData] = useState({
    name: '',
    collegeYear: 1,
    referralCode: '',
    totalDonations: 0,
    skills: {
      frontend: 70,
      backend: 70,
      database: 70,
      machineLearning: 70,
      devops: 70,
      uiux: 70
    },
    projects: 0,
    githubStars: 0,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: false },
      { name: "Backend Enthusiast", unlocked: false },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [message, setMessage] = useState('');
  const [useDemoMode, setUseDemoMode] = useState(false);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillChange = (skill, value) => {
    setFormData(prev => ({
      ...prev,
      skills: {
        ...prev.skills,
        [skill]: parseInt(value)
      }
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setMessage('');

    try {
      // Generate referral code if not provided
      if (!formData.referralCode) {
        const nameLower = formData.name.toLowerCase().replace(/\s+/g, '');
        formData.referralCode = `${nameLower}2025`;
      }

      // Try Firebase first, fallback to demo mode
      try {
        const candidateId = await candidatesService.addCandidate(formData);
        setMessage('✅ Candidate added successfully to Firebase!');
        setUseDemoMode(false);
      } catch (error) {
        console.log('Firebase not available, using demo mode');
        const candidateId = await localDemoService.addCandidate(formData);
        setMessage('✅ Candidate added successfully (Demo Mode)!');
        setUseDemoMode(true);
      }
      
      setFormData({
        name: '',
        collegeYear: 1,
        referralCode: '',
        totalDonations: 0,
        skills: {
          frontend: 70,
          backend: 70,
          database: 70,
          machineLearning: 70,
          devops: 70,
          uiux: 70
        },
        projects: 0,
        githubStars: 0,
        rewards: [
          { name: "Frontend Enthusiast", unlocked: false },
          { name: "Backend Enthusiast", unlocked: false },
          { name: "Full Stack Developer", unlocked: false },
          { name: "ML Enthusiast", unlocked: false }
        ]
      });

      if (onCandidateAdded) {
        onCandidateAdded();
      }
    } catch (error) {
      setMessage('❌ Error adding candidate: ' + error.message);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="add-candidate-container">
      <div className="add-candidate-header">
        <h3>➕ Add New Candidate</h3>
        <p>Add a new web development intern candidate</p>
        {useDemoMode && (
          <div className="demo-banner">
            🎭 Demo Mode - Data will be stored locally
          </div>
        )}
      </div>

      <form onSubmit={handleSubmit} className="add-candidate-form">
        {/* Basic Information */}
        <div className="form-section">
          <h4>📋 Basic Information</h4>
          <div className="form-row">
            <div className="form-group">
              <label>Full Name *</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleInputChange}
                required
                className="form-input"
                placeholder="Enter candidate name"
              />
            </div>
            <div className="form-group">
              <label>College Year *</label>
              <select
                name="collegeYear"
                value={formData.collegeYear}
                onChange={handleInputChange}
                required
                className="form-input"
              >
                <option value={1}>First Year</option>
                <option value={2}>Second Year</option>
                <option value={3}>Third Year</option>
                <option value={4}>Fourth Year</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="form-group">
              <label>Referral Code</label>
              <input
                type="text"
                name="referralCode"
                value={formData.referralCode}
                onChange={handleInputChange}
                className="form-input"
                placeholder="Auto-generated if empty"
              />
            </div>
            <div className="form-group">
              <label>Total Donations</label>
              <input
                type="number"
                name="totalDonations"
                value={formData.totalDonations}
                onChange={handleInputChange}
                className="form-input"
                min="0"
              />
            </div>
          </div>
        </div>

        {/* Skills Assessment */}
        <div className="form-section">
          <h4>🎯 Skills Assessment</h4>
          <div className="skills-grid">
            {Object.entries(formData.skills).map(([skill, score]) => (
              <div key={skill} className="skill-input-group">
                <label className="skill-label">
                  {skill.charAt(0).toUpperCase() + skill.slice(1)} Development
                </label>
                <div className="skill-input-container">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={score}
                    onChange={(e) => handleSkillChange(skill, e.target.value)}
                    className="skill-range"
                  />
                  <span className="skill-value">{score}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Projects & GitHub */}
        <div className="form-section">
          <h4>📊 Projects & GitHub</h4>
          <div className="form-row">
            <div className="form-group">
              <label>Number of Projects</label>
              <input
                type="number"
                name="projects"
                value={formData.projects}
                onChange={handleInputChange}
                className="form-input"
                min="0"
                placeholder="0"
              />
            </div>
            <div className="form-group">
              <label>GitHub Stars</label>
              <input
                type="number"
                name="githubStars"
                value={formData.githubStars}
                onChange={handleInputChange}
                className="form-input"
                min="0"
                placeholder="0"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <div className="form-actions">
          <button
            type="submit"
            disabled={isSubmitting}
            className="submit-btn"
          >
            {isSubmitting ? 'Adding...' : '➕ Add Candidate'}
          </button>
        </div>

        {message && (
          <div className={`message ${message.includes('Error') ? 'error' : 'success'}`}>
            {message}
          </div>
        )}

        <div className="demo-notice">
          <p><strong>💡 Note:</strong> If Firebase is not configured, candidates will be added to demo mode and won't persist after page refresh.</p>
        </div>
      </form>
    </div>
  );
};

export default AddCandidate; 