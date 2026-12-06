const formEncomenda = document.getElementById("form-encomenda");
const erroEncomenda = document.getElementById("erroEncomenda");
const sucessoEncomenda = document.getElementById("sucessoEncomenda");

// confirma antes de limpar o formulario
formEncomenda.addEventListener("reset", function (evento) {
    const confirmar = confirm("Tem certeza que deseja limpar todos os campos?");
    if (confirmar === false) {
        evento.preventDefault();
    } else {
        erroEncomenda.textContent = "";
        sucessoEncomenda.textContent = "";
    }
});
// valida e envia a encomenda
formEncomenda.addEventListener("submit", function (evento) {
    evento.preventDefault();

    const campoNome = document.getElementById("nome");
    const campoEmail = document.getElementById("email");
    const campoEntrega = document.getElementById("entrega");

    const nome = campoNome.value.trim();
    const email = campoEmail.value.trim();
    const entrega = campoEntrega.value;

    // limpa avisos anteriores
    erroEncomenda.textContent = "";
    sucessoEncomenda.textContent = "";
    campoNome.classList.remove("campo-invalido");
    campoEmail.classList.remove("campo-invalido");
    campoEntrega.classList.remove("campo-invalido");

    // regras proprias de validacao
    if (nome.length < 3) {
        erroEncomenda.textContent = "Digite seu nome completo (mínimo 3 letras).";
        campoNome.classList.add("campo-invalido");
        return;
    }

    if (email.indexOf("@") === -1) {
        erroEncomenda.textContent = "Digite um e-mail válido contendo @.";
        campoEmail.classList.add("campo-invalido");
        return;
    }

    if (entrega === "") {
        erroEncomenda.textContent = "Escolha a forma de entrega.";
        campoEntrega.classList.add("campo-invalido");
        return;
    }
    // soma o preco dos doces marcados
    let total = 0;
    if (document.getElementById("trad-1").checked) total = total + 3.00;
    if (document.getElementById("trad-2").checked) total = total + 3.00;
    if (document.getElementById("trad-3").checked) total = total + 3.50;
    if (document.getElementById("trad-4").checked) total = total + 3.50;
    if (document.getElementById("trad-5").checked) total = total + 4.50;

    if (document.getElementById("prem-1").checked) total = total + 5.50;
    if (document.getElementById("prem-2").checked) total = total + 6.50;
    if (document.getElementById("prem-3").checked) total = total + 5.50;
    if (document.getElementById("prem-4").checked) total = total + 7.00;
    if (document.getElementById("prem-5").checked) total = total + 6.50;

    if (document.getElementById("est-1").checked) total = total + 7.50;
    if (document.getElementById("est-2").checked) total = total + 9.00;
    if (document.getElementById("est-3").checked) total = total + 8.00;
    if (document.getElementById("est-4").checked) total = total + 8.50;
    if (document.getElementById("est-5").checked) total = total + 9.50;

    if (total === 0) {
        erroEncomenda.textContent = "Selecione pelo menos um doce na lista!";
        return;
    }
    // mostra mensagem de sucesso na tela
    sucessoEncomenda.textContent = "Encomenda confirmada para " + nome + "! Valor total: R$ " + total.toFixed(2) + " (" + entrega + ").";
});
