const hangouts = [
{
name:"Campus Cafe",
type:"cafe",
distance:"0.3 km",
address:"Near Library",
time:"10 AM - 10 PM"
},

{
name:"Food Street",
type:"food",
distance:"0.6 km",
address:"Main Market",
time:"11 AM - 11 PM"
},

{
name:"Central Park",
type:"park",
distance:"1 km",
address:"City Center",
time:"6 AM - 9 PM"
},

{
name:"Game Arena",
type:"gaming",
distance:"0.9 km",
address:"Mall 2nd Floor",
time:"12 PM - 12 AM"
}
];

function filterHangouts(type){

document.querySelectorAll(".filters button")
.forEach(btn=>btn.classList.remove("active"))

event.target.classList.add("active")

const container=document.getElementById("hangoutContainer")
container.innerHTML=""

hangouts
.filter(place=>place.type===type)
.forEach(place=>{

container.innerHTML+=`

<div class="place-card">

<div class="distance">${place.distance}</div>

<h3>${place.name}</h3>

<div class="info">📍 ${place.address}</div>
<div class="info">🕒 ${place.time}</div>

</div>

`

})

}

filterHangouts("cafe")