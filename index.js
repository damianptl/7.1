
let product = 60;


let budget = prompt("Hoeveel geld heeft u?");


let message = document.getElementById("message");


budget = Number(budget);


if (budget >= product) {
    message.textContent = "U heeft genoeg geld!";
    message.style.color = "green";
} else {
    message.textContent = "Helaas, te weinig geld";
    message.style.color = "red";
}
