
import { initializeApp } from "firebase/app";
import {getAuth, GoogleAuthProvider} from "firebase/auth"
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_APIKEY,
  authDomain: "fir-8e0e9.firebaseapp.com",
  projectId: "fir-8e0e9",
  storageBucket: "fir-8e0e9.firebasestorage.app",
  messagingSenderId: "620291777329",
  appId: "1:620291777329:web:201d0beaccdf4ab245c610"

};

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);

const provider = new GoogleAuthProvider()

export {auth , provider}