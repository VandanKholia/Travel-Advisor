// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore } from "firebase/firestore";
import { getAuth, GoogleAuthProvider, signInWithPopup, signOut } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD8tCknSusBL5E2rFzKaHBGe6-gqDu96DM",
  authDomain: "travel-planner-13.firebaseapp.com",
  projectId: "travel-planner-13",
  storageBucket: "travel-planner-13.firebasestorage.app",
  messagingSenderId: "383390691814",
  appId: "1:383390691814:web:d244df285510defc3a2627",
  measurementId: "G-T4BPC4H5V1"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
const auth = getAuth(app);
const provider = new GoogleAuthProvider();

export { auth, provider, signInWithPopup, signOut };