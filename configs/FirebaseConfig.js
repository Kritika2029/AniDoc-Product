// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyBKMtCLrBvloCM_V2TpzOpEbUAwqiW5Dsk",
  authDomain: "petaid-4dbcc.firebaseapp.com",
  projectId: "petaid-4dbcc",
  storageBucket: "petaid-4dbcc.firebasestorage.app",
  messagingSenderId: "581604152966",
  appId: "1:581604152966:web:a79d55225e31068cd42307"
};

// Initialize Firebase
export const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

