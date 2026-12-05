const menuButton = document.getElementById("menu-button");
const menuPopup = document.getElementById("menu-popup");

menuButton.addEventListener("click", () => {
  menuPopup.classList.add("active");

  setTimeout(() => {
    menuPopup.classList.remove("active");
  }, 5000); // fade out after 3 seconds
});