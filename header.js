const headerButtonRight = document.querySelectorAll(".headerButtonRight");
const headerButtonLeft = document.querySelectorAll(".headerButtonLeft");
const browesButton = document.querySelectorAll(".browesButton");
const buttons = document.querySelectorAll(".homeButton");

headerButtonRight.forEach(function(button) {
    button.addEventListener("click", function() {
        window.location.href = "underConcentrationPage.html";
    });
});

headerButtonLeft.forEach(function(button) {
    button.addEventListener("click", function() {
        window.location.href = "underConcentrationPage.html";
    });
});

browesButton.forEach(function(button) {
    button.addEventListener("click", function() {
        window.location.href = "underConcentrationPage.html";
    });
});

buttons.forEach((button) => {
    button.addEventListener("click", (event) => {
        event.preventDefault();
        window.location.href = "index.html";
    });
});
