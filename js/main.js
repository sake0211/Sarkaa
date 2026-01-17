const menuIcon = document.getElementById("menuIcon");
const menu = document.getElementById("menu");


menuIcon.addEventListener("click", () => {
  menu.classList.toggle("active");
});


menu.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    menu.classList.remove("active");
  });
});
