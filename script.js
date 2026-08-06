const colores = ["green", "blue", "red"];

document.querySelector("h5").onclick = function () {
  let numero = Math.floor(Math.random() * 3);
  this.style.color = colores[numero];
};