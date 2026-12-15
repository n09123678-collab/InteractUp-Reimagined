
// INTERACTUP WEBSITE INTERACTIONS

// Welcome message
document.addEventListener("DOMContentLoaded", function () {

    console.log("Welcome to InteractUp Reimagined!");

    // Smooth navigation
    const navigationLinks = document.querySelectorAll(".navbar a");

    navigationLinks.forEach(function (link) {
        link.addEventListener("click", function () {
            console.log("Navigation:", link.textContent);
        });
    });

    // Explore button interaction
    const exploreButton = document.querySelector(
        '.hero .btn'
    );

    if (exploreButton) {
        exploreButton.addEventListener("click", function () {
            console.log("Exploring InteractUp!");
        });
    }

    // Opportunity cards interaction
   const cards = document.querySelectorAll("#events .card");

cards.forEach(function (card) {
    card.addEventListener("click", function () {
        const title = card.querySelector("h3").textContent;
        const description = card.querySelector("p").textContent;

        alert(title + "\n\n" + description);
    });
});

    // Community button interaction
    const joinButton = document.querySelector(
        ".community .btn"
    );

    if (joinButton) {
        joinButton.addEventListener("click", function () {
    alert("Welcome to InteractUp!\n\nJoin our community to:\n\n1. Learn new skills\n2. Connect with students\n3. Participate in hackathons\n4. Share innovative ideas\n\nKeep learning and growing!");        
        });
    }

});
