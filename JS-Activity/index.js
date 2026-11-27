const button = document.getElementById("toggle");
const title = document.querySelector("h2");

button.addEventListener("click", function () {

    document.body.classList.toggle("bughaw");
    document.body.classList.toggle("berde");

    const isGreen = document.body.classList.contains("berde");

    if (isGreen) {
        title.textContent = "Kulay Berde";
        button.textContent = "Lights OFF";
    } else {
        title.textContent = "Kulay Bughaw";
        button.textContent = "Lights ON";
    }

});