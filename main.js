let nav = document.querySelector(".nav");
let hamburger = document.querySelector(".hamburger");

hamburger.addEventListener("click", (e) => {
    e.stopPropagation();
    nav.classList.toggle("active");
});

nav.addEventListener("click", (e) => {
    e.stopPropagation(); 
});

window.addEventListener("click", () => {
    nav.classList.remove("active");
}); 