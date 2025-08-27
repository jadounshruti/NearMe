// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey:import.meta.env.VITE_FIREBASE_API_KEY,
  authDomain: "nearme-91b22.firebaseapp.com",
  projectId: "nearme-91b22",
  storageBucket: "nearme-91b22.firebasestorage.app",
  messagingSenderId: "269177232026",
  appId: "1:269177232026:web:91c60f1c4d5d43e9981d23"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);