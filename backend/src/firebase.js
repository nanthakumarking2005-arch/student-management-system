import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyDvSjFGN1rdboCWrQXMo-5h6ayc5v5apJw",
  authDomain: "student-management-syste-24bfe.firebaseapp.com",
  projectId: "student-management-syste-24bfe",
  storageBucket: "student-management-syste-24bfe.firebasestorage.app",
  messagingSenderId: "461974896951",
  appId: "1:461974896951:web:b2871cba8f63740c22dab2",
  measurementId: "G-GHCGNJNR9H"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { app, auth, db, firebaseConfig };