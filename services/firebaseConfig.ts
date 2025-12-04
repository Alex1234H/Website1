import * as firebaseApp from 'firebase/app';
import { getFirestore } from 'firebase/firestore';
import * as firebaseAuth from 'firebase/auth';

// --- SCHRITT 5: HIER IHRE DATEN EINFÜGEN ---
// Ersetzen Sie den untenstehenden Block mit Ihren Daten aus der Firebase Konsole.
const firebaseConfig = {
  apiKey: "AIzaSyAgnQirWmG4Qzado7qH6NH9dEjkLUX4rSs",
  authDomain: "homepage1-57096.firebaseapp.com",
  projectId: "homepage1-57096",
  storageBucket: "homepage1-57096.firebasestorage.app",
  messagingSenderId: "217036398582",
  appId: "1:217036398582:web:79d1b6c28bedef0e95b1d7",
  measurementId: "G-464Z7PVK3Z"
};

// Initialize Firebase (prevent double initialization)
const app = !firebaseApp.getApps().length ? firebaseApp.initializeApp(firebaseConfig) : firebaseApp.getApp();
export const db = getFirestore(app);
export const auth = firebaseAuth.getAuth(app);