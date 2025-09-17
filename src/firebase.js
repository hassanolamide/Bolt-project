// src/firebase.js
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
   apiKey: "AIzaSyDSx6G7i3K7cSduTSmqzSjE3MgkYVBkazY",
  authDomain: "crime-sec.firebaseapp.com",
  projectId: "crime-sec",
  storageBucket: "crime-sec.firebasestorage.app",
  messagingSenderId: "317473614510",
  appId: "1:317473614510:web:60b5a72fd07cd4921d9b3f",
  measurementId: "G-TYPEZG5E21"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);

export default app;
