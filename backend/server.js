// backend/server.js
const express = require('express');
const cors = require('cors');
const app = express();
const PORT = 5000;

app.use(cors());

// Comprehensive web development internship data
const candidates = [
  {
    id: 1,
    name: "Sarah Chen",
    collegeYear: 3,
    referralCode: "sarah2025",
    totalDonations: 2500,
    skills: {
      frontend: 95,
      backend: 88,
      database: 92,
      machineLearning: 78,
      devops: 85,
      uiux: 90
    },
    projects: 12,
    githubStars: 45,
    rewards: [
      { name: "Frontend Master", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: false },
      { name: "DevOps Expert", unlocked: false }
    ]
  },
  {
    id: 2,
    name: "Alex Rodriguez",
    collegeYear: 4,
    referralCode: "alex2025",
    totalDonations: 3200,
    skills: {
      frontend: 88,
      backend: 95,
      database: 90,
      machineLearning: 92,
      devops: 88,
      uiux: 85
    },
    projects: 18,
    githubStars: 67,
    rewards: [
      { name: "Backend Master", unlocked: true },
      { name: "ML Expert", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "DevOps Expert", unlocked: false }
    ]
  },
  {
    id: 3,
    name: "Emily Johnson",
    collegeYear: 2,
    referralCode: "emily2025",
    totalDonations: 1800,
    skills: {
      frontend: 92,
      backend: 75,
      database: 78,
      machineLearning: 65,
      devops: 70,
      uiux: 95
    },
    projects: 8,
    githubStars: 32,
    rewards: [
      { name: "UI/UX Designer", unlocked: true },
      { name: "Frontend Master", unlocked: true },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
    id: 4,
    name: "Michael Kim",
    collegeYear: 1,
    referralCode: "michael2025",
    totalDonations: 1200,
    skills: {
      frontend: 85,
      backend: 70,
      database: 72,
      machineLearning: 60,
      devops: 65,
      uiux: 88
    },
    projects: 5,
    githubStars: 18,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "UI/UX Designer", unlocked: true },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
    id: 5,
    name: "Priya Patel",
    collegeYear: 4,
    referralCode: "priya2025",
    totalDonations: 2800,
    skills: {
      frontend: 90,
      backend: 92,
      database: 95,
      machineLearning: 88,
      devops: 90,
      uiux: 87
    },
    projects: 15,
    githubStars: 52,
    rewards: [
      { name: "Database Expert", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Expert", unlocked: true },
      { name: "DevOps Expert", unlocked: true }
    ]
  },
  {
    id: 6,
    name: "David Wilson",
    collegeYear: 3,
    referralCode: "david2025",
    totalDonations: 2100,
    skills: {
      frontend: 87,
      backend: 85,
      database: 88,
      machineLearning: 82,
      devops: 92,
      uiux: 83
    },
    projects: 11,
    githubStars: 38,
    rewards: [
      { name: "DevOps Master", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: false },
      { name: "Database Expert", unlocked: false }
    ]
  },
  {
    id: 7,
    name: "Lisa Wang",
    collegeYear: 2,
    referralCode: "lisa2025",
    totalDonations: 1600,
    skills: {
      frontend: 94,
      backend: 78,
      database: 80,
      machineLearning: 70,
      devops: 75,
      uiux: 92
    },
    projects: 9,
    githubStars: 28,
    rewards: [
      { name: "UI/UX Designer", unlocked: true },
      { name: "Frontend Master", unlocked: true },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
    id: 8,
    name: "James Thompson",
    collegeYear: 1,
    referralCode: "james2025",
    totalDonations: 900,
    skills: {
      frontend: 82,
      backend: 68,
      database: 70,
      machineLearning: 55,
      devops: 60,
      uiux: 85
    },
    projects: 4,
    githubStars: 12,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "UI/UX Designer", unlocked: true },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  }
];

// Calculate overall scores and rankings
const calculateOverallScore = (candidate) => {
  const skills = Object.values(candidate.skills);
  const avgSkills = skills.reduce((a, b) => a + b, 0) / skills.length;
  const projectBonus = candidate.projects * 2;
  const githubBonus = candidate.githubStars * 0.5;
  return Math.round(avgSkills + projectBonus + githubBonus);
};

// Add overall scores and sort by ranking
candidates.forEach(candidate => {
  candidate.overallScore = calculateOverallScore(candidate);
});

const rankedCandidates = [...candidates].sort((a, b) => b.overallScore - a.overallScore);

// Add ranking position
rankedCandidates.forEach((candidate, index) => {
  candidate.rank = index + 1;
});

// College year statistics
const yearStats = {
  1: { count: 0, avgScore: 0, candidates: [] },
  2: { count: 0, avgScore: 0, candidates: [] },
  3: { count: 0, avgScore: 0, candidates: [] },
  4: { count: 0, avgScore: 0, candidates: [] }
};

rankedCandidates.forEach(candidate => {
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

// API endpoints
app.get('/api/candidates', (req, res) => res.json(rankedCandidates));
app.get('/api/year-stats', (req, res) => res.json(yearStats));
app.get('/api/skills-analysis', (req, res) => {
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
    const scores = rankedCandidates.map(c => c.skills[skill]);
    const avg = scores.reduce((a, b) => a + b, 0) / scores.length;
    skillsAnalysis[skill].avg = Math.round(avg);
    skillsAnalysis[skill].top = rankedCandidates
      .sort((a, b) => b.skills[skill] - a.skills[skill])
      .slice(0, 3)
      .map(c => ({ name: c.name, score: c.skills[skill] }));
  });

  res.json(skillsAnalysis);
});

app.listen(PORT, () => console.log(`Backend running on http://localhost:${PORT}`));
