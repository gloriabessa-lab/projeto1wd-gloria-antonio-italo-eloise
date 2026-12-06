
// ==============================
// GALERIA - DESTINOS DOCES
// ==============================


// ELEMENTOS DO HTML

const fotosGaleria = document.querySelectorAll(".item-galeria");

const modal = document.getElementById("modalGaleria");

const imagemAmpliada = document.getElementById("imagemAmpliada");

const legendaFoto = document.getElementById("legendaFoto");

const fecharModal = document.getElementById("fecharModal");

const fotoAnterior = document.getElementById("fotoAnterior");

const proximaFoto = document.getElementById("proximaFoto");


// ==============================
// VARIÁVEIS DE CONTROLE
// ==============================

let indiceAtual = 0;

let elementoAnterior = null;


// ==============================
// ABRIR IMAGEM AMPLIADA
// ==============================

function abrirImagem(indice) {

    if (!modal || !imagemAmpliada) {
        return;
    }

    if (fotosGaleria.length === 0) {
        return;
    }

    indiceAtual = indice;

    const fotoSelecionada = fotosGaleria[indiceAtual];

    const imagem = fotoSelecionada.querySelector("img");

    if (!imagem) {
        return;
    }

    // CARREGAR IMAGEM

    imagemAmpliada.src = imagem.src;

    imagemAmpliada.alt = imagem.alt;

    // ATUALIZAR LEGENDA

    if (legendaFoto) {
        legendaFoto.textContent = imagem.alt;
    }

    // ABRIR MODAL

    modal.classList.add("ativo");

    modal.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    // FOCO NO BOTÃO FECHAR

    if (fecharModal) {
        fecharModal.focus();
    }

}


// ==============================
// CLIQUE NAS FOTOGRAFIAS
// ==============================

fotosGaleria.forEach(function (foto, indice) {

    foto.addEventListener("click", function () {

        elementoAnterior = foto;

        abrirImagem(indice);

    });

});


// ==============================
// PRÓXIMA FOTOGRAFIA
// ==============================

function proximaImagem() {

    if (fotosGaleria.length === 0) {
        return;
    }

    indiceAtual++;

    if (indiceAtual >= fotosGaleria.length) {
        indiceAtual = 0;
    }

    abrirImagem(indiceAtual);

}

if (proximaFoto) {

    proximaFoto.addEventListener("click", proximaImagem);

}


// ==============================
// FOTOGRAFIA ANTERIOR
// ==============================

function imagemAnterior() {

    if (fotosGaleria.length === 0) {
        return;
    }

    indiceAtual--;

    if (indiceAtual < 0) {
        indiceAtual = fotosGaleria.length - 1;
    }

    abrirImagem(indiceAtual);

}

if (fotoAnterior) {

    fotoAnterior.addEventListener("click", imagemAnterior);

}


// ==============================
// FECHAR MODAL
// ==============================

function fecharGaleria() {

    if (!modal) {
        return;
    }

    modal.classList.remove("ativo");

    modal.setAttribute("aria-hidden", "true");

    // LIMPAR IMAGEM

    if (imagemAmpliada) {
        imagemAmpliada.src = "";
        imagemAmpliada.alt = "";
    }

    // LIMPAR LEGENDA

    if (legendaFoto) {
        legendaFoto.textContent = "";
    }

    // RESTAURAR ROLAGEM

    document.body.style.overflow = "";

    // DEVOLVER FOCO À FOTO

    if (elementoAnterior) {
        elementoAnterior.focus();
        elementoAnterior = null;
    }

}


// BOTÃO FECHAR

if (fecharModal) {

    fecharModal.addEventListener("click", fecharGaleria);

}


// ==============================
// FECHAR AO CLICAR FORA
// ==============================

if (modal) {

    modal.addEventListener("click", function (evento) {

        if (evento.target === modal) {
            fecharGaleria();
        }

    });

}


// ==============================
// CONTROLES DO TECLADO
// ==============================

document.addEventListener("keydown", function (evento) {

    if (!modal || !modal.classList.contains("ativo")) {
        return;
    }

    // ESC FECHA O MODAL

    if (evento.key === "Escape") {

        fecharGaleria();

        return;

    }

    // SETA DIREITA

    if (evento.key === "ArrowRight") {

        evento.preventDefault();

        proximaImagem();

    }

    // SETA ESQUERDA

    if (evento.key === "ArrowLeft") {

        evento.preventDefault();

        imagemAnterior();

    }

});
