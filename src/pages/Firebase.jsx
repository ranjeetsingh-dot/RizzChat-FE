// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyDcuzw-VyWnSjgyI4qT1hg0ralYTDuzs6o",
  authDomain: "auth-022005.firebaseapp.com",
  projectId: "auth-022005",
  storageBucket: "auth-022005.firebasestorage.app",
  messagingSenderId: "821656109747",
  appId: "1:821656109747:web:dd629ad70c1af5c20826c6",
  measurementId: "G-FNFBK7LD1K"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);


export default app;