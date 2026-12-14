
console.log("LOVE.exe successfully initialized ❤️");

function createHeart() {
    const heart = document.createElement("div");

    heart.innerHTML = "❤️";
    heart.style.position = "fixed";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.bottom = "-30px";
    heart.style.fontSize = "20px";
    heart.style.pointerEvents = "none";
    heart.style.zIndex = "10";
    heart.style.animation = "floatHeart 6s linear forwards";

    document.body.appendChild(heart);

    setTimeout(() => heart.remove(), 6000);
}

const style = document.createElement("style");
style.innerHTML = `
@keyframes floatHeart {
    to {
        transform: translateY(-110vh) rotate(360deg);
        opacity: 0;
    }
}`;
document.head.appendChild(style);

setInterval(createHeart, 1500);


const gearButton = document.getElementById("gearButton");

gearButton.addEventListener("click", function(event) {

    event.preventDefault();

    if (gearButton.classList.contains("running")) {
        return;
    }

    // Start gear animation
    gearButton.classList.add("running");

    // Wait until gear meets laptop
    setTimeout(function() {
        window.location.href = "connection.html";
    }, 2100);

});


//connectionn page

function startConnection() {
    const message = document.getElementById("connectionMessage");
    const button = document.querySelector(".connection-btn");

    message.style.display = "block";
    button.style.display = "none";

    message.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


function flipCard(card) {
    card.classList.toggle("flipped");
}
