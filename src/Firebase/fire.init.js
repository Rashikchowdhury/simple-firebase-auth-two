import { getAuth } from "firebase/auth";

// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
    apiKey: "AIzaSyCnWi3i2RYbW3oU9PV2yFMSV5eLQFg_EJU",
    authDomain: "simple-firebase-auth-two-f4788.firebaseapp.com",
    projectId: "simple-firebase-auth-two-f4788",
    storageBucket: "simple-firebase-auth-two-f4788.firebasestorage.app",
    messagingSenderId: "891995533127",
    appId: "1:891995533127:web:7c239fd6edae8f03922662"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);