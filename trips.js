import { db, auth } from "./firebase.js";

import {
collection,
addDoc,
getDocs,
updateDoc,
doc,
arrayUnion
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";


// CREATE TRIP

window.createTrip = async function(){

let title = document.getElementById("tripTitle").value;
let date = document.getElementById("tripDate").value;
let spots = document.getElementById("tripSpots").value;
let desc = document.getElementById("tripDesc").value;

let user = auth.currentUser;

await addDoc(collection(db,"trips"),{

title:title,
date:date,
spots:parseInt(spots),
description:desc,
organizer:user.email,
joinedUsers:[]

});

alert("Trip Created!");

loadTrips();

}


// LOAD TRIPS

async function loadTrips(){

let tripContainer = document.querySelector(".trip-container");

tripContainer.innerHTML="";

let snapshot = await getDocs(collection(db,"trips"));

snapshot.forEach((docItem)=>{

let trip = docItem.data();

tripContainer.innerHTML += `

<div class="trip-card">

<h2>${trip.title}</h2>

<p class="organizer">
Organized by <b>${trip.organizer}</b>
</p>

<p class="trip-desc">
${trip.description}
</p>

<div class="trip-info">

<div class="info-box">
📅 ${trip.date}
</div>

<div class="info-box">
👥 ${trip.spots} spots left
</div>

</div>

<div class="trip-footer">

<button class="join-btn" onclick="joinTrip('${docItem.id}',${trip.spots})">
Join Trip
</button>

</div>

</div>

`;

});

}

loadTrips();


// JOIN TRIP

window.joinTrip = async function(id,spots){

let user = auth.currentUser;

if(spots <= 0){
alert("No spots left");
return;
}

let tripRef = doc(db,"trips",id);

await updateDoc(tripRef,{
spots:spots-1,
joinedUsers:arrayUnion(user.email)
});

alert("You joined the trip!");

loadTrips();

}