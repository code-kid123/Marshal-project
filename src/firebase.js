import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore"; // We need this for the database!

const firebaseConfig = {
  apiKey: "AIzaSyCDBtYAFYauk8OUaopHVU054gMdKTvtufQ",
  authDomain: "cake-database.firebaseapp.com",
  projectId: "cake-database",
  storageBucket: "cake-database.firebasestorage.app",
  messagingSenderId: "507421822060",
  appId: "1:507421822060:web:e9c3515633f75b95629c49",
  measurementId: "G-YWPYWCF87B"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// Initialize the Database (Firestore) and export it
export const db = getFirestore(app);