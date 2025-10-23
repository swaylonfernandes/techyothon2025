
import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";


const firebaseConfig = {
  apiKey: "AIzaSyBBjiY2fLho63Mih-oTyxUk7GnjEygGWuw",
  authDomain: "aura-journal-f2525.firebaseapp.com",
  projectId: "aura-journal-f2525",
  storageBucket: "aura-journal-f2525.firebasestorage.app",
  messagingSenderId: "177795157207",
  appId: "1:177795157207:web:138b5fea52513da0cb3492"
};


const app = initializeApp(firebaseConfig);
export const auth = getAuth(app);
export const db = getFirestore(app);