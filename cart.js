let cart = JSON.parse(localStorage.getItem("cart")) || [];

let cartDiv = document.getElementById("cart");

let total = 0;

cart.forEach(item => {

cartDiv.innerHTML += `

<p>

${item.name} - ${item.price} دينار

</p>

`;

total += Number(item.price);

});

document.getElementById("total").innerHTML =

"المجموع: " + total + " دينار";

function sendWhatsApp(){

let message="طلب جديد:%0A";

cart.forEach(item=>{

message += item.name + " - " + item.price + " دينار%0A";

});

window.open(

"https://wa.me/218925852000?text="+message

);

}

