import { db } from "./firebase.js";
import { collection, addDoc, getDocs } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-firestore.js";

/* POST RIDE */

async function postRide(){

let name = document.getElementById("name").value
let from = document.getElementById("from").value
let to = document.getElementById("to").value
let time = document.getElementById("time").value
let seats = parseInt(document.getElementById("seats").value)

if(!name || !from || !to || !time || !seats){
alert("Please fill all fields")
return
}

try{

await addDoc(collection(db,"rides"),{
name:name,
from:from,
to:to,
time:time,
seats:seats
})

alert("Ride posted successfully!")

document.getElementById("name").value=""
document.getElementById("from").value=""
document.getElementById("to").value=""
document.getElementById("time").value=""
document.getElementById("seats").value=""

displayRides()
quickMatch()

}catch(error){
console.error(error)
alert("Error posting ride")
}

}

/* DISPLAY RIDES */

async function displayRides(){

let rideList=document.getElementById("rideList")
if(!rideList) return

let querySnapshot = await getDocs(collection(db,"rides"))

let html=""

querySnapshot.forEach((doc)=>{

let r = doc.data()

html+=`

<div class="ride-card">

<div>
<strong>${r.name}</strong><br>
📍 ${r.from} → ${r.to}<br>
⏰ ${r.time} | 👥 ${r.seats} seats
</div>

<button class="join-btn">Join Ride</button>

</div>

`

})

rideList.innerHTML=html

}

/* QUICK MATCH */

async function quickMatch(){

let bestMatch=document.getElementById("bestMatch")
let otherMatches=document.getElementById("otherMatches")

if(!bestMatch) return

let querySnapshot = await getDocs(collection(db,"rides"))

let rides=[]

querySnapshot.forEach((doc)=>{
rides.push(doc.data())
})

if(rides.length===0){
bestMatch.innerHTML="No rides posted yet."
return
}

let best = rides[0]
let others = rides.slice(1)

bestMatch.innerHTML = `

<div class="best-match-card">

<div>
<strong>${best.name}</strong><br>
📍 ${best.from} → ${best.to}<br>
⏰ ${best.time} | 👥 ${best.seats} seats
</div>

<div class="match-badge">Best Match</div>

<button class="join-btn">Join Best Ride</button>

</div>

`

if(otherMatches){

let html=""

others.forEach(r=>{

html+=`

<div class="ride-card">

<div>
<strong>${r.name}</strong><br>
📍 ${r.from} → ${r.to}<br>
⏰ ${r.time} | 👥 ${r.seats} seats
</div>

<div class="match-badge small">Other Ride</div>

<button class="join-btn">Join</button>

</div>

`

})

otherMatches.innerHTML=html

}

}

/* RUN ONLY IF ELEMENTS EXIST */

displayRides()
quickMatch()

/* EXPOSE FUNCTION FOR BUTTON */

window.postRide = postRide
