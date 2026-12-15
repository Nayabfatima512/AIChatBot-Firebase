import { initializeApp } from "firebase/app";
import {getAuth} from 'firebase/auth'
import {getFirestore} from 'firebase/firestore'
const firebaseConfig = {
  apiKey: "AIzaSyDJOrslX9Budb8sYvg0Hdgiwxha1XKGYbo",
  authDomain: "ai-chatbot-9da55.firebaseapp.com",
  projectId: "ai-chatbot-9da55",
  storageBucket: "ai-chatbot-9da55.firebasestorage.app",
  messagingSenderId: "1089492864489",
  appId: "1:1089492864489:web:974bcd02922333dbbf0f78"
};


// Initialize Firebase
const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)
export const db = getFirestore(app);
