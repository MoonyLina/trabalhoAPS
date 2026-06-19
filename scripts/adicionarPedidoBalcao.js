

// //Seletor DOM
// const body = document.querySelector("body");

// //CreateElement
// const p = document.createElement("p");
// const footer = document.createElement("footer");
// p.textContent = "Doce Magia";

// //Alteração de elemento
// p.innerHTML = "&copy; 2024 Doces Magia. Todos os direitos reservados.";

// //appendChild
// footer.appendChild(p);
// body.appendChild(footer);


// ===============================
// 1. SELETORES DO DOM
// ===============================

// Pega o corpo da página
const body = document.querySelector("body");

// Pega a área onde estão os itens
const areaItens = document.querySelector(".itens");

// Pega o botão "+ Adicionar Item"
const botaoAdicionarItem = document.querySelector(".botao button");

// Pega o botão "Salvar"
const botaoSalvar = document.querySelector(".salvar");


// ===============================
// 2. ESTOQUE DOS INGREDIENTES
// ===============================

const estoque = {
    "leite condensado": 10,
    "chocolate": 8,
    "coco": 6,
    "acucar": 100,
    "leite": 50,
    "cacau": 10
};


// ===============================
// 3. PONTO MÍNIMO DOS INGREDIENTES
// ===============================

const pontoMinimo = {
    "leite condensado": 5,
    "chocolate": 4,
    "coco": 3,
    "acucar": 10,
    "leite": 10,
    "cacau": 5
};


// ===============================
// 4. LISTA DE DOCES E INGREDIENTES
// ===============================

const doces = {
    "brigadeiro": {
        "leite condensado": 1,
        "chocolate": 1
    },

    "beijinho": {
        "leite condensado": 1,
        "coco": 1
    },
};

// ===============================
// 5. FUNÇÃO PARA VERIFICAR ESTOQUE BAIXO
// ===============================

const salvar = document.querySelector(".salvar");

salvar.addEventListener("click", function(event) {
    event.preventDefault();

    const STRqtd = document.querySelector(".itens input[type='number']");
    const doce = document.querySelector(".itens input[type='text']");

    const NUMqtd = Number(STRqtd.value);
    const nomeDoce = doce.value.toLowerCase().trim();

    if (!doces[nomeDoce]) {
        alert("Doce não encontrado. Digite brigadeiro ou beijinho.");
        return;
    }

    const ingredientesDoDoce = doces[nomeDoce];

    for (let ingrediente in ingredientesDoDoce) {
        const qtdUsadaPorUnidade = ingredientesDoDoce[ingrediente];

        const qtdTotalUsada = qtdUsadaPorUnidade * NUMqtd;

        const estoqueFinal = estoque[ingrediente] - qtdTotalUsada;

        if (estoqueFinal <= pontoMinimo[ingrediente]) {
            alert(
                "Atenção! Estoque baixo de " + ingrediente +
                "\nEstoque atual: " + estoque[ingrediente] +
                "\nQuantidade usada: " + qtdTotalUsada +
                "\nEstoque final: " + estoqueFinal +
                "\nPonto mínimo: " + pontoMinimo[ingrediente]
            );
        }
    }
});