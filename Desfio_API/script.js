const botao = document.getElementById("buscar");

botao.addEventListener("click", buscarPersonagem);

async function buscarPersonagem() {

    const nome = document.getElementById("nome").value;

    const resultado = document.getElementById("resultado");

    if (nome.trim() === "") {
        resultado.innerHTML = "<p>Digite um nome!</p>";
        return;
    }

    resultado.innerHTML = "<p>Buscando personagem...</p>";

    try {

        const resposta = await fetch(
            "https://dragonball-api.com/api/characters?name=" + encodeURIComponent(nome)
        );

        if (!resposta.ok) {
            throw new Error("Erro ao consultar a API");
        }

        const dados = await resposta.json();

        if (!Array.isArray(dados) || dados.length === 0) {
            resultado.innerHTML = "<p>Personagem não encontrado!</p>";
            return;
        }

        const personagem = dados[0];

        resultado.innerHTML = `
            <h2>${personagem.name}</h2>

            <img src="${personagem.image}" alt="${personagem.name}">

            <p><strong>Gênero:</strong> ${personagem.gender}</p>

            <p><strong>KI:</strong> ${personagem.ki}</p>

            <p><strong>MAXKI:</strong> ${personagem.maxKi}</p>
        `;

    } catch (erro) {

        resultado.innerHTML = "<p>Não foi possível buscar o personagem.</p>";

        console.log(erro);
    }
}