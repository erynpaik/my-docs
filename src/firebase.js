// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDdxdg2zWddJOlmuzF-Fdg3_wPs7qXWak4",
  authDomain: "my-docs-78760.firebaseapp.com",
  projectId: "my-docs-78760",
  storageBucket: "my-docs-78760.firebasestorage.app",
  messagingSenderId: "173381905410",
  appId: "1:173381905410:web:2d6c41e09e982005388b1b",
  measurementId: "G-4SZS5DF6WF"
};

const app = initializeApp(firebaseConfig); 

export const db = getFirestore(app);