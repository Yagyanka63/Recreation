import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";

import { getFirestore } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

import { getAuth } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";


const firebaseConfig = {
apiKey: "AIzaSyAPlIjHSocBerwaX6iHtLljQHOh--UPyiE",
authDomain: "sathride63.firebaseapp.com",
projectId: "sathride63",
storageBucket: "sathride63.firebasestorage.app",
messagingSenderId: "49070525648",
appId: "1:49070525648:web:275916c637205eb9f0a2d5",
measurementId: "G-FWPCRTX45B"
};

const app = initializeApp(firebaseConfig);

export const db = getFirestore(app);

export const auth = getAuth(app);