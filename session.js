import { auth, db } from "./firebase.js";

import {
onAuthStateChanged,
signOut
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
doc,
getDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// CHECK USER LOGIN

onAuthStateChanged(auth, async (user) => {

if(user){

// GET USER NAME FROM DATABASE

let docRef = doc(db,"users",user.uid);
let docSnap = await getDoc(docRef);

if(docSnap.exists()){

let data = docSnap.data();

let username = document.getElementById("username");

if(username){
username.innerText = data.name;
}

}

}else{

// IF NOT LOGGED IN

window.location.href="login.html";

}

});


// LOGOUT BUTTON

let logoutBtn = document.getElementById("logoutBtn");

if(logoutBtn){

logoutBtn.addEventListener("click", async ()=>{

await signOut(auth);

alert("Logged out successfully");

window.location.href="login.html";

});

}