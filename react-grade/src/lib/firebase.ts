import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

let app, auth, db;

try {
  const firebaseConfig = {
    apiKey: process.env.FIREBASE_API_KEY || "demo-api-key",
    authDomain: process.env.FIREBASE_AUTH_DOMAIN || "demo.firebaseapp.com",
    projectId: process.env.FIREBASE_PROJECT_ID || "demo-project",
    storageBucket: process.env.FIREBASE_STORAGE_BUCKET || "demo.appspot.com",
    messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID || "123456789",
    appId: process.env.FIREBASE_APP_ID || "1:123456789:web:abcdef123456789",
  };
  app = initializeApp(firebaseConfig);
  auth = getAuth(app);
  db = getFirestore(app);
} catch (error) {
  console.warn("Firebase not configured, using mock mode for development");
}

export { app, auth, db };
