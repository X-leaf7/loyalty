// lib/firebaseClient.ts
import { initializeApp, getApps } from 'firebase/app';
import { getAuth, Auth } from 'firebase/auth';

const firebaseConfig = {
  apiKey: process.env.NEXT_PUBLIC_FIREBASE_API_KEY,
  authDomain: process.env.NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN,
  projectId: process.env.NEXT_PUBLIC_FIREBASE_PROJECT_ID,
};

// Initialize Firebase app (only once)
const app = !getApps().length
  ? initializeApp(firebaseConfig)
  : getApps()[0];

// Initialize Firebase Authentication
export const firebaseAuth: Auth = getAuth(app);
