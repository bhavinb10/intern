import { candidatesService } from '../services/firebaseService';

// Sample candidates data
const sampleCandidates = [
  {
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
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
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
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: true }
    ]
  },
  {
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
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: false },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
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
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: false },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  },
  {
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
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: true }
    ]
  },
  {
    name: "Alex Thompson",
    collegeYear: 2,
    referralCode: "alex2025",
    totalDonations: 120,
    skills: {
      frontend: 78,
      backend: 82,
      database: 85,
      machineLearning: 88,
      devops: 80,
      uiux: 75
    },
    projects: 10,
    githubStars: 34,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: true }
    ]
  },
  {
    name: "Maria Garcia",
    collegeYear: 4,
    referralCode: "maria2025",
    totalDonations: 250,
    skills: {
      frontend: 85,
      backend: 90,
      database: 92,
      machineLearning: 88,
      devops: 95,
      uiux: 80
    },
    projects: 18,
    githubStars: 78,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: true },
      { name: "Full Stack Developer", unlocked: true },
      { name: "ML Enthusiast", unlocked: true }
    ]
  },
  {
    name: "James Wilson",
    collegeYear: 1,
    referralCode: "james2025",
    totalDonations: 60,
    skills: {
      frontend: 80,
      backend: 65,
      database: 60,
      machineLearning: 55,
      devops: 50,
      uiux: 85
    },
    projects: 6,
    githubStars: 8,
    rewards: [
      { name: "Frontend Enthusiast", unlocked: true },
      { name: "Backend Enthusiast", unlocked: false },
      { name: "Full Stack Developer", unlocked: false },
      { name: "ML Enthusiast", unlocked: false }
    ]
  }
];

// Function to seed the database
export const seedDatabase = async () => {
  try {
    console.log('🌱 Seeding database with sample candidates...');
    
    for (const candidate of sampleCandidates) {
      await candidatesService.addCandidate(candidate);
      console.log(`✅ Added ${candidate.name}`);
    }
    
    console.log('🎉 Database seeded successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error seeding database:', error);
    return false;
  }
};

// Function to clear all data (for testing)
export const clearDatabase = async () => {
  try {
    console.log('🗑️ Clearing database...');
    const candidates = await candidatesService.getAllCandidates();
    
    for (const candidate of candidates) {
      await candidatesService.deleteCandidate(candidate.id);
      console.log(`🗑️ Deleted ${candidate.name}`);
    }
    
    console.log('✅ Database cleared successfully!');
    return true;
  } catch (error) {
    console.error('❌ Error clearing database:', error);
    return false;
  }
}; 