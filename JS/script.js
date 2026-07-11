const btnTop = document.querySelector(".back-to-top");

btnTop.style.display = "none";

window.addEventListener("scroll", () => {
    if (window.scrollY > 300) {
        btnTop.style.display = "block";
    } else {
        btnTop.style.display = "none";
    }
});