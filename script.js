const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function(){

let filter = searchInput.value.toLowerCase();

let cards = document.querySelectorAll(".card");

cards.forEach(card=>{

let title = card.querySelector("h3").textContent.toLowerCase();

if(title.includes(filter)){

card.style.display="block";

}

else{

card.style.display="none";

}

});

});

// Smooth Scroll

document.querySelectorAll("a").forEach(anchor=>{

anchor.addEventListener("click",function(e){

if(this.getAttribute("href").startsWith("#")){

e.preventDefault();

document.querySelector(this.getAttribute("href")).scrollIntoView({

behavior:"smooth"

});

}

});

});

// Read More Button

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("click",()=>{

alert("Article Page Coming Soon!");

});

});
