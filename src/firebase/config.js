// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // <-- add this for Firestore

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyC6l5vwecNqmikMWsw4ifb-xr81GS9fDaI",
  authDomain: "defecttracker-1b999.firebaseapp.com",
  projectId: "defecttracker-1b999",
  storageBucket: "defecttracker-1b999.appspot.com", // fixed small typo
  messagingSenderId: "117761253529",
  appId: "1:117761253529:web:2d3cbb7762fbb43e109808"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app); // <-- Firestore instance

export { db };
