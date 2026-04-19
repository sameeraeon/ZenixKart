import { getApp, getApps, initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey:
    import.meta.env.VITE_FIREBASE_API_KEY || "AIzaSyCvVLbtuikjRceqh0wndpIso3SsiskVs4E",
  authDomain:
    import.meta.env.VITE_FIREBASE_AUTH_DOMAIN || "einstakart-6b38e.firebaseapp.com",
  projectId: import.meta.env.VITE_FIREBASE_PROJECT_ID || "einstakart-6b38e",
  storageBucket:
    import.meta.env.VITE_FIREBASE_STORAGE_BUCKET || "einstakart-6b38e.firebasestorage.app",
  messagingSenderId:
    import.meta.env.VITE_FIREBASE_MESSAGING_SENDER_ID || "976682951293",
  appId:
    import.meta.env.VITE_FIREBASE_APP_ID || "1:976682951293:web:c88b4759b813c9ed3f8714",
  measurementId: import.meta.env.VITE_FIREBASE_MEASUREMENT_ID || "G-9D0SB9L9SY",
};

const app = getApps().length ? getApp() : initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
