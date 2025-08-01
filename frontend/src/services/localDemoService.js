// Local demo data for testing without Firebase
let demoCandidates = [
  {
    id: "1",
    name: "Sarah Johnson",
    collegeYear: 3,
    referralCode: "sarah2025",
    totalDonations: 150,
    skills: {
      frontend: 95,
      backend: 88,
      database: 82,
      machineLearning: 75,
      devops: 70,
      uiux: 90
    },
    projects: 12,
    githubStars: 45,
    overallScore: 89,
    rank: 1,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
    id: "2",
    name: "Michael Chen",
    collegeYear: 4,
    referralCode: "michael2025",
    totalDonations: 200,
    skills: {
      frontend: 88,
      backend: 92,
      database: 95,
      machineLearning: 85,
      devops: 88,
      uiux: 82
    },
    projects: 15,
    githubStars: 67,
    overallScore: 92,
    rank: 2,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: true }
    ]
  },
  {
    id: "3",
    name: "Emily Rodriguez",
    collegeYear: 2,
    referralCode: "emily2025",
    totalDonations: 75,
    skills: {
      frontend: 92,
      backend: 78,
      database: 70,
      machineLearning: 65,
      devops: 60,
      uiux: 95
    },
    projects: 8,
    githubStars: 23,
    overallScore: 78,
    rank: 3,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: false },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
    id: "4",
    name: "David Kim",
    collegeYear: 1,
    referralCode: "david2025",
    totalDonations: 50,
    skills: {
      frontend: 85,
      backend: 70,
      database: 65,
      machineLearning: 60,
      devops: 55,
      uiux: 88
    },
    projects: 5,
    githubStars: 12,
    overallScore: 72,
    rank: 4,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: false },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
    id: "5",
    name: "Lisa Wang",
    collegeYear: 3,
    referralCode: "lisa2025",
    totalDonations: 180,
    skills: {
      frontend: 90,
      backend: 85,
      database: 88,
      machineLearning: 92,
      devops: 75,
      uiux: 85
    },
    projects: 14,
    githubStars: 56,
    overallScore: 88,
    rank: 5,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: true }
    ]
  }
];

// Utility function to calculate overall score
const calculateOverallScore = (candidate) => {
  const skills = Object.values(candidate.skills);
  const avgSkills = skills.reduce((a, b) => a + b, 0) / skills.length;
  const projectBonus = candidate.projects * 2;
  const githubBonus = candidate.githubStars * 0.5;
  return Math.round(avgSkills + projectBonus + githubBonus);
};

// Utility function to update rankings
const updateRankings = () => {
  demoCandidates.sort((a, b) => b.overallScore - a.overallScore);
  demoCandidates.forEach((candidate, index) => {
    candidate.rank = index + 1;
  });
};

// Local demo service
export const localDemoService = {
  // Simulate real-time updates
  subscribeToCandidates: (callback) => {
    // Simulate loading delay
    setTimeout(() => {
      callback([...demoCandidates]);
    }, 1000);
    
    // Return a cleanup function
    return () => {};
  },

  // Get all candidates
  getAllCandidates: async () => {
    return [...demoCandidates];
  },

  // Add new candidate
  addCandidate: async (candidateData) => {
    const newCandidate = {
      ...candidateData,
      id: Date.now().toString(),
      overallScore: calculateOverallScore(candidateData)
    };
    
    demoCandidates.push(newCandidate);
    updateRankings();
    
    console.log('Added candidate to demo mode:', newCandidate.name);
    return newCandidate.id;
  },

  // Update candidate
  updateCandidate: async (id, updateData) => {
    const index = demoCandidates.findIndex(c => c.id === id);
    if (index !== -1) {
      demoCandidates[index] = { ...demoCandidates[index], ...updateData };
      updateRankings();
    }
  },

  // Delete candidate
  deleteCandidate: async (id) => {
    const index = demoCandidates.findIndex(c => c.id === id);
    if (index !== -1) {
      demoCandidates.splice(index, 1);
      updateRankings();
    }
  },

  // Reset to original demo data
  resetDemoData: () => {
    demoCandidates = [
      {
        id: "1",
        name: "Sarah Johnson",
        collegeYear: 3,
        referralCode: "sarah2025",
        totalDonations: 150,
        skills: {
          frontend: 95,
          backend: 88,
          database: 82,
          machineLearning: 75,
          devops: 70,
          uiux: 90
        },
        projects: 12,
        githubStars: 45,
        overallScore: 89,
        rank: 1,
        rewards: [
          { name: "Frontend Enthusiast", unlocked: true },
          { name: "Backend Enthusiast", unlocked: true },
          { name: "Full Stack Developer", unlocked: true },
          { name: "ML Enthusiast", unlocked: false }
        ]
      },
      {
        id: "2",
        name: "Michael Chen",
        collegeYear: 4,
        referralCode: "michael2025",
        totalDonations: 200,
        skills: {
          frontend: 88,
          backend: 92,
          database: 95,
          machineLearning: 85,
          devops: 88,
          uiux: 82
        },
        projects: 15,
        githubStars: 67,
        overallScore: 92,
        rank: 2,
        rewards: [
          { name: "Frontend Enthusiast", unlocked: true },
          { name: "Backend Enthusiast", unlocked: true },
          { name: "Full Stack Developer", unlocked: true },
          { name: "ML Enthusiast", unlocked: true }
        ]
      },
      {
        id: "3",
        name: "Emily Rodriguez",
        collegeYear: 2,
        referralCode: "emily2025",
        totalDonations: 75,
        skills: {
          frontend: 92,
          backend: 78,
          database: 70,
          machineLearning: 65,
          devops: 60,
          uiux: 95
        },
        projects: 8,
        githubStars: 23,
        overallScore: 78,
        rank: 3,
        rewards: [
          { name: "Frontend Enthusiast", unlocked: true },
          { name: "Backend Enthusiast", unlocked: false },
          { name: "Full Stack Developer", unlocked: false },
          { name: "ML Enthusiast", unlocked: false }
        ]
      },
      {
        id: "4",
        name: "David Kim",
        collegeYear: 1,
        referralCode: "david2025",
        totalDonations: 50,
        skills: {
          frontend: 85,
          backend: 70,
          database: 65,
          machineLearning: 60,
          devops: 55,
          uiux: 88
        },
        projects: 5,
        githubStars: 12,
        overallScore: 72,
        rank: 4,
        rewards: [
          { name: "Frontend Enthusiast", unlocked: true },
          { name: "Backend Enthusiast", unlocked: false },
          { name: "Full Stack Developer", unlocked: false },
          { name: "ML Enthusiast", unlocked: false }
        ]
      },
      {
        id: "5",
        name: "Lisa Wang",
        collegeYear: 3,
        referralCode: "lisa2025",
        totalDonations: 180,
        skills: {
          frontend: 90,
          backend: 85,
          database: 88,
          machineLearning: 92,
          devops: 75,
          uiux: 85
        },
        projects: 14,
        githubStars: 56,
        overallScore: 88,
        rank: 5,
        rewards: [
          { name: "Frontend Enthusiast", unlocked: true },
          { name: "Backend Enthusiast", unlocked: true },
          { name: "Full Stack Developer", unlocked: true },
          { name: "ML Enthusiast", unlocked: true }
        ]
      }
    ];
  }
}; 