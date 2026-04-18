function toggleForms() {
  document.getElementById("registerForm").classList.toggle("active");
  document.getElementById("loginForm").classList.toggle("active");
}

// Simple validation
document.getElementById("registerForm").addEventListener("submit", function(e) {
  e.preventDefault();

  let password = this.querySelectorAll("input")[3].value;
  let confirm = this.querySelectorAll("input")[4].value;

  if (password !== confirm) {
    alert("Passwords do not match!");
    return;
  }

  alert("Registered successfully (frontend only)");
});

document.getElementById("loginForm").addEventListener("submit", function(e) {
  e.preventDefault();
  alert("Login successful (frontend only)");
});
 import { db } from "./firebase.js";

import {
collection,
getDocs
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


async function loadDashboardStats(){

// ACTIVE RIDES
let ridesSnapshot = await getDocs(collection(db,"rides"));
document.getElementById("activeRides").innerText = ridesSnapshot.size;


// RIDES SHARED
document.getElementById("ridesShared").innerText = ridesSnapshot.size;


// ACTIVE TRIPS
let tripsSnapshot = await getDocs(collection(db,"trips"));
document.getElementById("activeTrips").innerText = tripsSnapshot.size;

}

loadDashboardStats();