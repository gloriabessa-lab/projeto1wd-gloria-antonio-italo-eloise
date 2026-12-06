// valores iniciais
let total = 128;
let somaNotas = 128 * 4.9;
let qtd5 = 115;
let qtd4 = 10;
let qtd3 = 3;

const btnAbrir = document.getElementById("btnAbrirForm");
const btnCancelar = document.getElementById("btnCancelarForm");
const form = document.getElementById("formAvaliacao");
const lista = document.getElementById("listaComentarios");
const erro = document.getElementById("erroForm");
const sucesso = document.getElementById("sucessoForm");

// abre e fecha o formulario
btnAbrir.addEventListener("click", function () {
    form.classList.toggle("aberto");
    sucesso.textContent = "";
});

// fecha ao clicar fora do formulario
document.addEventListener("click", function (evento) {
    if (!form.contains(evento.target) && evento.target !== btnAbrir) {
        form.classList.remove("aberto");
    }
});

// limpa e esconde o formulario
btnCancelar.addEventListener("click", function () {
    form.reset();
    erro.textContent = "";
    form.classList.remove("aberto");
});

// valida e envia a avaliacao
form.addEventListener("submit", function (evento) {
    evento.preventDefault(); 
    
    const campoNome = document.getElementById("nomeCliente");
    const campoComentario = document.getElementById("comentarioCliente");

    const nome = campoNome.value.trim();
    const comentario = campoComentario.value.trim();
    const nota = Number(document.getElementById("notaCliente").value);

    campoNome.classList.remove("campo-invalido");
    campoComentario.classList.remove("campo-invalido");
    erro.textContent = "";

    if (nome.length < 2) {
        erro.textContent = "Preencha seu nome (mínimo 2 letras).";
        campoNome.classList.add("campo-invalido");
        return;
    }

    if (comentario.length < 4) {
        erro.textContent = "Escreva um comentário com pelo menos 4 letras.";
        campoComentario.classList.add("campo-invalido");
        return;
    }

    // calcula a nova media e atualiza na tela
    total = total + 1;
    somaNotas = somaNotas + nota;
    const media = somaNotas / total;

    document.getElementById("totalAvaliacoes").textContent = total;
    document.getElementById("notaGeral").textContent = media.toFixed(1);

    // atualiza as estrelas e as barras
    let estrelasGerais = "★★★★★";
    if (media < 4.5) estrelasGerais = "★★★★☆";
    if (media < 3.5) estrelasGerais = "★★★☆☆";
    if (media < 2.5) estrelasGerais = "★★☆☆☆";
    if (media < 1.5) estrelasGerais = "★☆☆☆☆";
    document.getElementById("estrelasGerais").textContent = estrelasGerais;

    if (nota === 5) qtd5 = qtd5 + 1;
    if (nota === 4) qtd4 = qtd4 + 1;
    if (nota === 3) qtd3 = qtd3 + 1;

    document.getElementById("barra5").style.width = ((qtd5 / total) * 100) + "%";
    document.getElementById("barra4").style.width = ((qtd4 / total) * 100) + "%";
    document.getElementById("barra3").style.width = ((qtd3 / total) * 100) + "%";

    let estrelasCard = "★☆☆☆☆";
    if (nota === 2) estrelasCard = "★★☆☆☆";
    if (nota === 3) estrelasCard = "★★★☆☆";
    if (nota === 4) estrelasCard = "★★★★☆";
    if (nota === 5) estrelasCard = "★★★★★";

    // adiciona o comentario na lista
    const novoComentario = '<article class="card-comentario">' +
        '<div class="cabecalho-card">' + 
            '<div class="autor-info">' +
                '<div class="icone-avatar" aria-hidden="true">👤</div>' +
                '<strong>' + nome + '</strong>' +
            '</div>' + 
            '<span class="estrelas-card" aria-hidden="true">' + estrelasCard + '</span>' +
        '</div>' +
        '<p>' + comentario + '</p>' +
    '</article>';
        
    lista.innerHTML = novoComentario + lista.innerHTML;

    form.reset();
    form.classList.remove("aberto");
    sucesso.textContent = "Obrigado pela sua avaliação, " + nome + "!";
});
