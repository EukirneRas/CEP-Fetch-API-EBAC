const campos = document.querySelectorAll("input");
const cepInput = document.getElementById("cep");
const btnLimpar = document.getElementById("limpar");


window.addEventListener("load", () => {
    const dadosSalvos = JSON.parse(localStorage.getItem("cadastro"));

    if (dadosSalvos) {
        document.getElementById("nome").value = dadosSalvos.nome || "";
        document.getElementById("email").value = dadosSalvos.email || "";
        document.getElementById("cep").value = dadosSalvos.cep || "";
        document.getElementById("rua").value = dadosSalvos.rua || "";
        document.getElementById("bairro").value = dadosSalvos.bairro || "";
        document.getElementById("cidade").value = dadosSalvos.cidade || "";
        document.getElementById("estado").value = dadosSalvos.estado || "";
    }
});


campos.forEach(campo => {
    campo.addEventListener("input", salvarDados);
});

function salvarDados() {
    const dados = {
        nome: document.getElementById("nome").value,
        email: document.getElementById("email").value,
        cep: document.getElementById("cep").value,
        rua: document.getElementById("rua").value,
        bairro: document.getElementById("bairro").value,
        cidade: document.getElementById("cidade").value,
        estado: document.getElementById("estado").value
    };

    localStorage.setItem("cadastro", JSON.stringify(dados));
}


cepInput.addEventListener("blur", async () => {

    let cep = cepInput.value.replace(/\D/g, "");

    if (cep.length !== 8) {
        return;
    }

    try {
        const resposta = await fetch(
            `https://viacep.com.br/ws/${cep}/json/`
        );

        const dados = await resposta.json();

        if (!dados.erro) {
            document.getElementById("rua").value = dados.logradouro;
            document.getElementById("bairro").value = dados.bairro;
            document.getElementById("cidade").value = dados.localidade;
            document.getElementById("estado").value = dados.uf;

            salvarDados();
        } else {
            alert("CEP não encontrado!");
        }

    } catch (erro) {
        alert("Erro ao consultar o CEP.");
        console.error(erro);
    }
});


btnLimpar.addEventListener("click", () => {

    localStorage.removeItem("cadastro");

    document.getElementById("formCadastro").reset();

    alert("Dados removidos com sucesso!");
});