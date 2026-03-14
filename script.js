
function wrong(){
alert("You clicked HOME but opened the wrong page.");
}

function deleteStuff(){
alert("Flights deleted accidentally.");
}

function fakeError(){
alert("ERROR 500: Ticket disappeared.");
}

function buyPotato(){
alert("You bought potatoes instead of tickets.");
}

function popup(){
alert("Important message: Click random buttons.");
}

function fakeLoading(){
alert("Loading flights... please wait 47 minutes.");
}

function logout(){
alert("Booking failed. You have been logged out.");
}


// RUNAWAY BUTTON
const btn = document.getElementById("escape");

btn.addEventListener("mouseover",()=>{

let x=Math.random()*window.innerWidth;
let y=Math.random()*window.innerHeight;

btn.style.left=x+"px";
btn.style.top=y+"px";

});


// RANDOM POPUPS
setInterval(()=>{
alert("SPECIAL OFFER: Buy 2 flights get 1 potato");
},20000);