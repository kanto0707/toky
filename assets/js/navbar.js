let burgerBtn = document.getElementById("burgerBtn");
let navLinks = document.getElementById("navLinks");
let navOverlay = document.getElementById("navOverlay");

function openMenu() {
    navLinks.classList.add("is-open");
    burgerBtn.classList.add("is-open");
    navOverlay.classList.add("is-visible");
    burgerBtn.setAttribute("aria-expanded", "true");
    document.body.style.overflow = "hidden";
}

function closeMenu() {
    navLinks.classList.remove("is-open");
    burgerBtn.classList.remove("is-open");
    navOverlay.classList.remove("is-visible");
    burgerBtn.setAttribute("aria-expanded", "false");
    document.body.style.overflow = "";
}

burgerBtn.addEventListener("click", function () {
    if (burgerBtn.classList.contains("is-open")) {
        closeMenu();
    } else {
        openMenu();
    }
});

navOverlay.addEventListener("click", function () {
    closeMenu();
});

let links = navLinks.querySelectorAll(".nav-link");

links.forEach(function(link) {
    link.addEventListener("click", function () {
        closeMenu();
    });
});

window.addEventListener("resize", function () {
    if (window.innerWidth > 480) {
        closeMenu();
    }
});