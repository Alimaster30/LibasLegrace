import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: process.env.REACT_APP_FIREBASE_API_KEY || "demo",
  authDomain: process.env.REACT_APP_FIREBASE_AUTH_DOMAIN || "demo",
  projectId: process.env.REACT_APP_FIREBASE_PROJECT_ID || "demo",
  storageBucket: process.env.REACT_APP_FIREBASE_STORAGE_BUCKET || "demo",
  messagingSenderId: process.env.REACT_APP_FIREBASE_MESSAGING_SENDER_ID || "demo",
  appId: process.env.REACT_APP_FIREBASE_APP_ID || "demo"
};

let app, auth, db;

try {
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn("Firebase not configured. Using fallback authentication.");
}

export { auth, db };
export default app;
