// Explore Campus Button
const exploreButton = document.querySelector("#home button");

exploreButton.addEventListener("click", function() {
    document.querySelector("#departments").scrollIntoView({
        behavior: "smooth"
    });
});

// Navigation Active Link
const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {
    link.addEventListener("click", function() {
        navLinks.forEach(function(item) {
            item.style.color = "#333";
        });

        link.style.color = "#2878c8";
    });
});
