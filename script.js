// Navigation Active Link

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(function(link) {

link.addEventListener("click", function() {

    navLinks.forEach(function(item) {
        item.classList.remove("active");
    });

    this.classList.add("active");

});
});

// Scroll Reveal Animation

const revealSections = document.querySelectorAll(".reveal");

function revealOnScroll() {

revealSections.forEach(function(section) {

    const position = section.getBoundingClientRect().top;

    if (position < window.innerHeight - 100) {

        section.classList.add("show");

    }

});
}

window.addEventListener("scroll", revealOnScroll);

window.addEventListener("load", revealOnScroll);

// Welcome Message

console.log("Welcome to My Portfolio!");

// Current Year

const footer = document.querySelector("footer");

if (footer) {
footer.innerHTML = <p>© ${new Date().getFullYear()} My Portfolio | All Rights Reserved</p>;
}