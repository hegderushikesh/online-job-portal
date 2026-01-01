// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getFirestore, collection, getDocs } from 'firebase/firestore/lite';



const firebaseConfig = {
  apiKey: "AIzaSyBmE9oxKJ3FCdmOV9wn9swCRDXooLMJ92A",
  authDomain: "online-job-portal-77d16.firebaseapp.com",
  projectId: "online-job-portal-77d16",
  storageBucket: "online-job-portal-77d16.firebasestorage.app",
  messagingSenderId: "64142866536",
  appId: "1:64142866536:web:42832ea06e8d19b94de3dd",
  measurementId: "G-P3LZ1DR14C"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const db = getFirestore(app);
export { db };