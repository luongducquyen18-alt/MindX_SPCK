// Cấu hình kết nối Firebase của dự án em
// Import các hàm từ Firebase v10+ (ES Module)
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.8.0/firebase-app.js";
import { 
    getAuth, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged,
    updateProfile 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-auth.js";
import { 
    getFirestore, 
    doc, 
    setDoc, 
    getDoc 
} from "https://www.gstatic.com/firebasejs/10.8.0/firebase-firestore.js";

// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyD98fksFEeyD_WlIQOHzVXFpDJkHIyrLj4",
  authDomain: "spck-c5553.firebaseapp.com",
  projectId: "spck-c5553",
  storageBucket: "spck-c5553.firebasestorage.app",
  messagingSenderId: "639274463244",
  appId: "1:639274463244:web:05b45b9fa109ef0d6e3e29",
  measurementId: "G-S89F7GLQL2"
};



// Khởi tạo Firebase
const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

export { 
    auth, 
    db, 
    createUserWithEmailAndPassword, 
    signInWithEmailAndPassword, 
    signOut, 
    onAuthStateChanged,
    updateProfile,
    doc, 
    setDoc, 
    getDoc 
};