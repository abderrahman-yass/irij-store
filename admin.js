const firebaseConfig = {
  apiKey: "AIzaSyCMQyeGCh4DXkBWt7y842bXaGw2NotFI-w",
  authDomain: "yassoum-store.firebaseapp.com",
  projectId: "yassoum-store",
  storageBucket: "yassoum-store.firebasestorage.app",
  messagingSenderId: "699636006780",
  appId: "1:699636006780:web:88fb39d9f6e617741deef9",
  measurementId: "G-23GPYQ8XX7"
};
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";
import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

const app = initializeApp(firebaseConfig);

const auth = getAuth(app);
const db = getFirestore(app);
import { signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

const email = document.getElementById("email");
const password = document.getElementById("password");
const loginBtn = document.getElementById("loginBtn");

loginBtn.addEventListener("click", () => {
  signInWithEmailAndPassword(auth, email.value, password.value)
    .then(() => {
      alert("Login mzyan");
    })
    .catch((error) => {
      alert(error.message);
    });
});
