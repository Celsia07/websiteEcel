const hamburger = document.getElementById("hamburger");
const navMenu = document.querySelector(".nav-menu");

hamburger.addEventListener("click", () => {

    hamburger.classList.toggle("active");

    navMenu.classList.toggle("active");
});

function openCard(){
    document
    .getElementById("identityPopup")
    .classList.add("show");
}

function closeCard(){
    document
    .getElementById("identityPopup")
    .classList.remove("show");
}