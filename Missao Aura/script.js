
const perfis = [
    {
        id: 1,
        nome: "Engenheiro de Sistemas",
        categoria: "Construção",
        descricao: "Transforma problemas em soluções e desenvolve tecnologias para a missão.",
        imagem: "perfil-1.jpg"
    },
    {
        id: 2,
        nome: "Cientista Explorador",
        categoria: "Investigação",
        descricao: "Pesquisa, analisa evidências e descobre como o planeta funciona.",
        imagem: "perfil-2.jpg"
    },
    {
        id: 3,
        nome: "Explorador de Campo",
        categoria: "Exploração",
        descricao: "Descobre lugares, experimenta alternativas e enfrenta situações novas.",
        imagem: "perfil-3.jpg"
    },
    {
        id: 4,
        nome: "Estrategista da Missão",
        categoria: "Planejamento",
        descricao: "Organiza informações, coordena pessoas e decide os próximos passos.",
        imagem: "perfil-4.jpg"
    }
];

const formulario = document.getElementById("formulario");
const resultado = document.getElementById("resultado");
const conteudoResultado = document.getElementById("conteudoResultado");
const nascimento = document.getElementById("nascimento");

// Impede a seleção de uma data futura.
const hoje = new Date();
const dataLocal = [
    hoje.getFullYear(),
    String(hoje.getMonth() + 1).padStart(2, "0"),
    String(hoje.getDate()).padStart(2, "0")
].join("-");

nascimento.max = dataLocal;

// Calcula a idade considerando se o aniversário já ocorreu.
function calcularIdade(data) {
    const [ano, mes, dia] = data.split("-").map(Number);

    let idade = hoje.getFullYear() - ano;

    const aniversarioAindaNaoOcorreu =
        hoje.getMonth() + 1 < mes ||
        (hoje.getMonth() + 1 === mes && hoje.getDate() < dia);

    if (aniversarioAindaNaoOcorreu) {
        idade--;
    }

    return idade;
}

formulario.addEventListener("submit", function(event) {
    event.preventDefault();

    const nome = document.getElementById("nome").value.trim();
    const dataNascimento = nascimento.value;

    // Validação dos campos.
    if (!nome || !dataNascimento) {
        alert("Preencha seu nome e sua data de nascimento!");
        return;
    }

    // Valida também a data caso o campo seja alterado manualmente.
    const [ano, mes, dia] = dataNascimento.split("-").map(Number);
    const dataInformada = new Date(ano, mes - 1, dia);

    if (
        dataInformada.getFullYear() !== ano ||
        dataInformada.getMonth() !== mes - 1 ||
        dataInformada.getDate() !== dia ||
        dataInformada > hoje
    ) {
        alert("Informe uma data de nascimento válida, que não seja futura.");
        return;
    }

    const idade = calcularIdade(dataNascimento);

    // Cada resposta soma um ponto ao perfil correspondente.
    const pontuacao = [0, 0, 0, 0];

    for (let i = 1; i <= 4; i++) {
        const resposta = document.querySelector(
            `input[name="p${i}"]:checked`
        );

        if (!resposta) {
            alert("Responda todas as quatro perguntas!");
            return;
        }

        const idPerfil = Number(resposta.value);
        pontuacao[idPerfil - 1]++;
    }

    const maiorPontuacao = Math.max(...pontuacao);

    // Localiza todos os perfis com a maior pontuação.
    const vencedores = perfis.filter(
        (perfil, indice) => pontuacao[indice] === maiorPontuacao
    );

    let mensagem;

    if (vencedores.length === 1) {
        mensagem = "Seu perfil principal foi identificado!";
    } else {
        mensagem = "Você tem um perfil combinado! Confira os resultados empatados.";
    }

    let html = `
        <p>Olá, <strong>${escaparHTML(nome)}</strong>!</p>
        <p>Idade: <strong>${idade} anos</strong></p>
        <p class="mensagem">${mensagem}</p>
    `;

    vencedores.forEach(perfil => {
        html += `
            <article>
                <h3>${perfil.nome}</h3>
                <p class="perfil-categoria">
                    Categorias: ${perfil.categoria}
                </p>
                <img
                    src="imagem/${perfil.imagem}"
                    alt="Ilustração do perfil ${perfil.nome}"
                    onerror="this.style.display='none'"
                >
                <p>${perfil.descricao}</p>
                <p>Pontuação: ${maiorPontuacao} de 4</p>
            </article>
        `;
    });

    conteudoResultado.innerHTML = html;
    resultado.hidden = false;
    resultado.scrollIntoView({ behavior: "smooth" });
});

// Evita que o nome digitado seja interpretado como HTML.
function escaparHTML(texto) {
    return texto.replace(/[&<>"']/g, caractere => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#39;"
    })[caractere]);
}

// Permite refazer o questionário.
document.getElementById("reiniciar").addEventListener("click", function() {
    formulario.reset();
    resultado.hidden = true;
    conteudoResultado.innerHTML = "";
    window.scrollTo({ top: 0, behavior: "smooth" });
});
