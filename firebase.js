import { initializeApp } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-app.js";
import { getAuth, createUserWithEmailAndPassword, signOut ,GoogleAuthProvider, signInWithPopup, signInWithEmailAndPassword , onAuthStateChanged } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-auth.js";
import { getFirestore , doc, setDoc, getDocs, addDoc, updateDoc, deleteDoc, collection, getDoc , serverTimestamp,
  where , query,
  orderBy  } from "https://www.gstatic.com/firebasejs/12.8.0/firebase-firestore.js";

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyChQdGw3EDV9mtP2u1sPrKGBuQT9Hzk7g0",
  authDomain: "food-application-37dbf.firebaseapp.com",
  projectId: "food-application-37dbf",
  storageBucket: "food-application-37dbf.firebasestorage.app",
  messagingSenderId: "776919847459",
  appId: "1:776919847459:web:feb51f4b2a4af0b5e61796"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);

export {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
  signInWithEmailAndPassword,
  signOut ,
  doc,
  setDoc,
  addDoc,
  getDoc,
  getDocs,
  updateDoc,
  deleteDoc,
  collection ,
  serverTimestamp,
  where , 
  query,
  orderBy,
  onAuthStateChanged
};
