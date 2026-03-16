let nav = document.querySelector(".nav");

let hamburger = document.querySelector(".hamburger");

hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
})