// Import the functions you need from the SDKs you need
import { initializeApp, getApps } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

const firebaseConfig = {
  projectId: "techtrack-fh2ah",
  appId: "1:348116768267:web:fe8b2f09cdf4b74ee1990e",
  storageBucket: "techtrack-fh2ah.firebasestorage.app",
  apiKey: "AIzaSyA8K7jRybzYToGnGq0kvKEMOGY02mqm8xE",
  authDomain: "techtrack-fh2ah.firebaseapp.com",
  messagingSenderId: "348116768267"
};


// Initialize Firebase
let app;
if (!getApps().length) {
  app = initializeApp(firebaseConfig);
} else {
  app = getApps()[0];
}

const db = getFirestore(app);
const auth = getAuth(app);

export { db, auth };
