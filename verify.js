
let score = 0;
const plane = document.getElementById("plane");
const scoreText = document.getElementById("score");

plane.addEventListener("click", () => {

score++;
scoreText.textContent = score;

movePlane();

if(score >= 5){
alert("Verification successful!");

window.location.href = "main.html";;
}

});

function movePlane(){

let x = Math.random() * 520;
let y = Math.random() * 320;

plane.style.left = x + "px";
plane.style.top = y + "px";

}

// Move automatically every second
setInterval(movePlane,1000);