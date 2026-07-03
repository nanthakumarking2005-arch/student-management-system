// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyCewTcaVcit5_47NniecGUFQKnEsJFECGU",
  authDomain: "student-7f6a7.firebaseapp.com",
  projectId: "student-7f6a7",
  storageBucket: "student-7f6a7.firebasestorage.app",
  messagingSenderId: "597757652614",
  appId: "1:597757652614:web:cd6c52a68fd6cb1af8eb07",
  measurementId: "G-YN343YB5F6"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);