// WAIT FOR THE HTML PAGE TO LOAD
document.addEventListener("DOMContentLoaded", function () {

    // Get the splash screen element
    const splashScreen = document.getElementById("splash-screen");

    // Check if splash screen exists
    if (splashScreen) {

        // Show splash screen for 2 seconds
        setTimeout(function () {

            // Add fade-out effect
            splashScreen.classList.add("hide-splash");

            // Remove splash screen after animation
            setTimeout(function () {

                splashScreen.style.display = "none";

            }, 600);

        }, 2000);

    }

});