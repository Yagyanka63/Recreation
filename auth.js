import { auth, db } from "./firebase.js";

import {
createUserWithEmailAndPassword,
signInWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

import {
doc,
setDoc
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// REGISTER

const registerForm = document.getElementById("registerForm");

if(registerForm){

registerForm.addEventListener("submit", async (e)=>{

e.preventDefault();

let name = document.getElementById("name").value;
let email = document.getElementById("email").value;
let password = document.getElementById("password").value;
let confirm = document.getElementById("confirm").value;

if(password !== confirm){
alert("Passwords do not match");
return;
}

try{

let userCredential = await createUserWithEmailAndPassword(auth,email,password);

let user = userCredential.user;

await setDoc(doc(db,"users",user.uid),{
name: name,
email: email
});

alert("Account created successfully");

window.location.href="login.html";

}catch(error){

alert(error.message);

}

});

}


// LOGIN

const loginForm = document.getElementById("loginForm");

if(loginForm){

loginForm.addEventListener("submit", async (e)=>{

e.preventDefault();

let email = document.getElementById("loginEmail").value;
let password = document.getElementById("loginPassword").value;

try{

await signInWithEmailAndPassword(auth,email,password);

alert("Login successful");

window.location.href="dashboard.html";

}catch(error){

alert(error.message);

}

});

}