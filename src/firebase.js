import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA70Q0x3PjaNFwkvhtFjpKyoF_zMSr3bs4",
  authDomain: "ajk-school-website.firebaseapp.com",
  projectId: "ajk-school-website",
  storageBucket: "ajk-school-website.firebasestorage.app",
  messagingSenderId: "545739998981",
  appId: "1:545739998981:web:6ac1dbec20e2931d42d96c"
};

const app = initializeApp(firebaseConfig);
export const db = getFirestore(app);
