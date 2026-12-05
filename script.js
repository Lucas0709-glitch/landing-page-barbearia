// 1. PEGAR os elementos
const botao = document.querySelector(".menu-toggle");
const menu = document.querySelector("#menu");

// 2. ESPERAR o clique no botão e 3. REAGIR
botao.addEventListener("click", function () {
    console.log("cliquei!");
  const estaAberto = menu.classList.toggle("aberto");
  botao.setAttribute("aria-expanded", estaAberto);
});

// Bônus: fechar o menu quando clicar num link
const links = menu.querySelectorAll("a");

links.forEach(function (link) {
  link.addEventListener("click", function () {
    menu.classList.remove("aberto");
    botao.setAttribute("aria-expanded", "false");
  });
});