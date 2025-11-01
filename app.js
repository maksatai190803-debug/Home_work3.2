const tabs = document.querySelectorAll(".tab");
const contents = document.querySelectorAll(".tab-content");
const images = document.querySelectorAll(".tab-image");

tabs.forEach((tab, index) => {
    tab.addEventListener("click", () => {
    document.querySelector(".tab.active").classList.remove("active");
    tab.classList.add("active");

    document.querySelector(".tab-content.active").classList.remove("active");
    contents[index].classList.add("active");

    document.querySelector(".tab-image.active").classList.remove("active");
    images[index].classList.add("active");
    });
});