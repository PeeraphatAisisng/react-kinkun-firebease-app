
import { initializeApp, getApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyA2r4OiR9hZGllgELKxqsSSDJDCciUxY_4",
  authDomain: "kinkun-auto-project.firebaseapp.com",
  projectId: "kinkun-auto-project",
  storageBucket: "kinkun-auto-project.appspot.com", // <-- fixed: ".app" → ".appspot.com"
  messagingSenderId: "814366446123",
  appId: "1:814366446123:web:e0c6a9e7fc07f34cce906e"
};

// Corrected initialization
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

export const firestoreDB = getFirestore(app);
