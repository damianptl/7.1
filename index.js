
let budget = 100;
let product = 60;


let message = document.getElementById("message");


if (budget >= product) {
    message.textContent = "U heeft genoeg geld!";
    message.style.color = "green"; // bonus: groene tekst
} else {
    message.textContent = "Helaas, te weinig geld";
    message.style.color = "red"; // bonus: rode tekst
}
