const places = [
{
name:"Campus Bookstore",
type:"stationary",
distance:"0.2 km",
address:"Shopping Complex, Ground Floor",
phone:"9876543210",
time:"9 AM - 9 PM"
},
{
name:"City Hospital",
type:"hospital",
distance:"1.2 km",
address:"Main Road",
phone:"9876543211",
time:"24 Hours"
},
{
name:"MedPlus Pharmacy",
type:"pharmacy",
distance:"0.5 km",
address:"Near Bus Stop",
phone:"9876543212",
time:"8 AM - 11 PM"
},
{
name:"Mobile World",
type:"mobile",
distance:"0.8 km",
address:"Market Street",
phone:"9876543213",
time:"10 AM - 8 PM"
}
];

function filterItems(type){

document.querySelectorAll(".filters button")
.forEach(btn=>btn.classList.remove("active"))

event.target.classList.add("active")

const container=document.getElementById("placesContainer")
container.innerHTML=""

places
.filter(place=>place.type===type)
.forEach(place=>{

container.innerHTML+=`

<div class="place-card">

<div class="distance">${place.distance}</div>

<h3>${place.name}</h3>

<div class="info">📍 ${place.address}</div>
<div class="info">📞 ${place.phone}</div>
<div class="info">🕒 ${place.time}</div>

</div>

`

})
}

filterItems("stationary")