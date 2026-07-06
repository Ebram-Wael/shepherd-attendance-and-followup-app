// src/lib/firebase.ts
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

// Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBD83YbE5s5NDJU7fxyIn55ZvcjXCVoHnw",
  authDomain: "shepherd-16c52.firebaseapp.com",
  databaseURL: "https://shepherd-16c52-default-rtdb.firebaseio.com",
  projectId: "shepherd-16c52",
  storageBucket: "shepherd-16c52.appspot.com",
  messagingSenderId: "351740924225",
  appId: "1:351740924225:web:49639cc56a316aac5c11c0",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Services
export const db = getFirestore(app);   // Firestore
export const auth = getAuth(app);      // Authentication
