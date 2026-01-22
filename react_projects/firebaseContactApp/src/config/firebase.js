// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import {getFirestore} from 'firebase/firestore'; 

// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyAaJReHMYPGyijbJzsNTYunMWFvGbwk1E0",
  authDomain: "contactapp-41cd7.firebaseapp.com",
  projectId: "contactapp-41cd7",
  storageBucket: "contactapp-41cd7.firebasestorage.app",
  messagingSenderId: "187665894153",
  appId: "1:187665894153:web:a1809ab217b511f5d021d8",
  measurementId: "G-D4VJQ7C1Y6"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const db = getFirestore(app); 