// Typing effect

var text = "A best friend is one soul in two bodies 💖";
var i = 0;

function typing(){

if(i < text.length){

document.getElementById("typing").innerHTML += text.charAt(i);

i++;

setTimeout(typing,60);

}

}

typing();


// Surprise message

function surprise(){

document.getElementById("message").innerHTML =
"You are my favorite person and my forever friend ❤️";

confetti();

}


// Confetti effect

function confetti(){

for(let i=0;i<100;i++){

let div = document.createElement("div");

div.style.position="fixed";
div.style.width="10px";
div.style.height="10px";
div.style.background="red";
div.style.top=Math.random()*window.innerHeight+"px";
div.style.left=Math.random()*window.innerWidth+"px";

document.body.appendChild(div);

setTimeout(()=>{
div.remove();
},2000);

}

}