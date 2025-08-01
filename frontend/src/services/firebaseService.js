import { 
  collection, 
  doc, 
  getDocs, 
  addDoc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  onSnapshot,
  where,
  serverTimestamp 
} from 'firebase/firestore';
import { db } from '../firebase';

// Collection names
const COLLECTIONS = {
  CANDIDATES: 'candidates',
  SKILLS_ANALYSIS: 'skillsAnalysis',
  YEAR_STATS: 'yearStats'
};

// Check if Firebase is properly configured
const isFirebaseConfigured = () => {
  try {
    // Check if the config has real values (not demo values)
    const config = db.app.options;
    return config.apiKey && config.apiKey !== 'demo-api-key-replace-with-real-one';
  } catch (error) {
    return false;
  }
};

// Candidates Service
export const candidatesService = {
  // Get all candidates with real-time updates
  subscribeToCandidates: (callback) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const q = query(collection(db, COLLECTIONS.CANDIDATES), orderBy('overallScore', 'desc'));
      return onSnapshot(q, (snapshot) => {
        const candidates = [];
        snapshot.forEach((doc) => {
          candidates.push({ id: doc.id, ...doc.data() });
        });
        callback(candidates);
      });
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Firebase not available');
    }
  },

  // Get all candidates
  getAllCandidates: async () => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const q = query(collection(db, COLLECTIONS.CANDIDATES), orderBy('overallScore', 'desc'));
      const snapshot = await getDocs(q);
      const candidates = [];
      snapshot.forEach((doc) => {
        candidates.push({ id: doc.id, ...doc.data() });
      });
      return candidates;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Firebase not available');
    }
  },

  // Add new candidate
  addCandidate: async (candidateData) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const docRef = await addDoc(collection(db, COLLECTIONS.CANDIDATES), {
        ...candidateData,
        createdAt: serverTimestamp(),
        updatedAt: serverTimestamp()
      });
      return docRef.id;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to add candidate to Firebase');
    }
  },

  // Update candidate
  updateCandidate: async (id, updateData) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const docRef = doc(db, COLLECTIONS.CANDIDATES, id);
      await updateDoc(docRef, {
        ...updateData,
        updatedAt: serverTimestamp()
      });
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to update candidate');
    }
  },

  // Delete candidate
  deleteCandidate: async (id) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const docRef = doc(db, COLLECTIONS.CANDIDATES, id);
      await deleteDoc(docRef);
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to delete candidate');
    }
  },

  // Get candidate by ID
  getCandidateById: async (id) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const docRef = doc(db, COLLECTIONS.CANDIDATES, id);
      const docSnap = await getDocs(docRef);
      if (docSnap.exists()) {
        return { id: docSnap.id, ...docSnap.data() };
      }
      return null;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to get candidate');
    }
  }
};

// Skills Analysis Service
export const skillsAnalysisService = {
  // Calculate and store skills analysis
  calculateSkillsAnalysis: async (candidates) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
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

      // Store in Firebase
      const docRef = doc(db, COLLECTIONS.SKILLS_ANALYSIS, 'current');
      await updateDoc(docRef, {
        analysis: skillsAnalysis,
        updatedAt: serverTimestamp()
      });

      return skillsAnalysis;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to calculate skills analysis');
    }
  },

  // Get skills analysis
  getSkillsAnalysis: async () => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const docRef = doc(db, COLLECTIONS.SKILLS_ANALYSIS, 'current');
      const docSnap = await getDocs(docRef);
      if (docSnap.exists()) {
        return docSnap.data().analysis;
      }
      return null;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to get skills analysis');
    }
  }
};

// Year Statistics Service
export const yearStatsService = {
  // Calculate and store year statistics
  calculateYearStats: async (candidates) => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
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

      // Store in Firebase
      const docRef = doc(db, COLLECTIONS.YEAR_STATS, 'current');
      await updateDoc(docRef, {
        stats: yearStats,
        updatedAt: serverTimestamp()
      });

      return yearStats;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to calculate year stats');
    }
  },

  // Get year statistics
  getYearStats: async () => {
    if (!isFirebaseConfigured()) {
      throw new Error('Firebase not configured');
    }

    try {
      const docRef = doc(db, COLLECTIONS.YEAR_STATS, 'current');
      const docSnap = await getDocs(docRef);
      if (docSnap.exists()) {
        return docSnap.data().stats;
      }
      return null;
    } catch (error) {
      console.error('Firebase error:', error);
      throw new Error('Failed to get year stats');
    }
  }
};

// Utility functions
export const calculateOverallScore = (candidate) => {
  const skills = Object.values(candidate.skills);
  const avgSkills = skills.reduce((a, b) => a + b, 0) / skills.length;
  const projectBonus = candidate.projects * 2;
  const githubBonus = candidate.githubStars * 0.5;
  return Math.round(avgSkills + projectBonus + githubBonus);
};

export const updateCandidateRankings = async (candidates) => {
  if (!isFirebaseConfigured()) {
    throw new Error('Firebase not configured');
  }

  try {
    // Update overall scores and rankings
    const updatedCandidates = candidates.map(candidate => ({
      ...candidate,
      overallScore: calculateOverallScore(candidate)
    }));

    // Sort by overall score
    updatedCandidates.sort((a, b) => b.overallScore - a.overallScore);

    // Add ranking position
    updatedCandidates.forEach((candidate, index) => {
      candidate.rank = index + 1;
    });

    // Update all candidates in Firebase
    const updatePromises = updatedCandidates.map(candidate =>
      candidatesService.updateCandidate(candidate.id, {
        overallScore: candidate.overallScore,
        rank: candidate.rank
      })
    );

    await Promise.all(updatePromises);

    return updatedCandidates;
  } catch (error) {
    console.error('Firebase error:', error);
    throw new Error('Failed to update rankings');
  }
}; 