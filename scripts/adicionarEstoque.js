

//Seletor DOM
const body = document.querySelector("body");
const header = document.querySelector("header");

//CreateElement
const h1 = document.createElement("h1");
const img = document.createElement("img");
img.src = "../images/strawberry-cake.png";
img.alt = "Logo do Doces Magia";
h1.textContent = "Estoque";

//Alteração de elemento
h1.textContent = "Adicionar Estoque - Doce Magia";

//appendChild
header.appendChild(h1);
header.appendChild(img);
body.appendChild(header);


