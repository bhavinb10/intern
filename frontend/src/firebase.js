import { initializeApp } from 'firebase/app';
import { getFirestore } from 'firebase/firestore';

// DEMO CONFIGURATION - Replace with your actual Firebase config
// To get your config:
// 1. Go to https://console.firebase.google.com/
// 2. Create a new project
// 3. Click "Add app" (</> icon)
// 4. Choose "Web"
// 5. Copy the firebaseConfig object below

const firebaseConfig = {
  apiKey: "demo-api-key-replace-with-real-one",
  authDomain: "your-project-id.firebaseapp.com",
  projectId: "your-project-id",
  storageBucket: "your-project-id.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdefghijklmnop"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize Firestore
export const db = getFirestore(app);

export default app; 