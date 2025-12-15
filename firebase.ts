import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  apiKey: "AIzaSyBgD9Cr6cIAsXd-JvTCDc67-nN0OHOKKIQ",
  authDomain: "legoeducationstudio.firebaseapp.com",
  projectId: "legoeducationstudio",
  storageBucket: "legoeducationstudio.firebasestorage.app",
  messagingSenderId: "23002929128",
  appId: "1:23002929128:web:c0b4e67d47037cd60e765d"
};

// Singleton pattern: voorkom dubbele initialisatie
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();
const db = getFirestore(app);
const auth = getAuth(app);

// Check of de config geldig is. 
// Als de API key een placeholder is of leeg, gaan we in Demo mode.
const isConfigured = firebaseConfig.apiKey && 
                     firebaseConfig.apiKey !== "JOUW_ECHTE_API_KEY_HIER" &&
                     firebaseConfig.apiKey.length > 0;

export { db, auth, isConfigured };