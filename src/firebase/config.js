import { initializeApp } from "firebase/app";
import { getAuth, GoogleAuthProvider } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getDatabase } from "firebase/database";

const firebaseConfig = {
  apiKey: "AIzaSyBQKsBGlzPDOYi46HkGzUr-6qWUEQFS1u8",
  authDomain: "gametron-db238.firebaseapp.com",
  databaseURL: "https://gametron-db238-default-rtdb.asia-southeast1.firebasedatabase.app",
  projectId: "gametron-db238",
  storageBucket: "gametron-db238.firebasestorage.app",
  messagingSenderId: "937236395113",
  appId: "1:937236395113:web:2c259a0832b2cb0c281ef8",
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const googleProvider = new GoogleAuthProvider();
export const db = getFirestore(app);
export const rtdb = getDatabase(app);

export default app;