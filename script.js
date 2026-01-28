const janela = document.querySelector(".carrossel");
const imagens = document.querySelectorAll(".carrossel img");

let indice = 0;

function carrossel() {
  indice++;
  if (indice > imagens.length - 1) indice = 0;

  janela.style.transform = `translateX(${-indice * 296}px)`;
}

setInterval(carrossel, 2000);
