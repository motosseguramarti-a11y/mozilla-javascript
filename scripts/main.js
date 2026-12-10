// Cambiar la imagen al hacer clic.
const myImage = document.querySelector("img");
function changeImage() {
  const mySrc = myImage.getAttribute("src");
  if (mySrc === "images/firefox-icon.png") {
    myImage.setAttribute("src", "images/firefox2.png");
  } else {
    myImage.setAttribute("src", "images/firefox-icon.png");
  }
}
myImage.addEventListener("click", changeImage);
myImage.addEventListener("keydown", (event) => {
  if (event.key === "Enter" || event.key === " ") {
    event.preventDefault();
    changeImage();
  }
});
// Personalizar el título y guardar el nombre en el navegador.
const myButton = document.querySelector("button");
const myHeading = document.querySelector("h1");
function setUserName() {
  const myName = prompt("Por favor, introduce tu nombre.");
  if (!myName || !myName.trim()) {
    return; // Mantener el saludo anterior si se cancela o se deja vacío.
  }
  try { localStorage.setItem("name", myName.trim()); } catch {}
  myHeading.textContent = `Mozilla is cool, ${myName.trim()}`;
}
let storedName; try { storedName = localStorage.getItem("name"); } catch {}
if (!storedName) {
  setUserName();
} else {
  myHeading.textContent = `Mozilla is cool, ${storedName}`;
}
myButton.addEventListener("click", setUserName);
