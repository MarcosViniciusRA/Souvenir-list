const botaoAdicionar = document.getElementById("adicionar");
const form = document.getElementById("forms");
const tbody = document.getElementById("corpo");
const API_URL = "https://6b0619ac57fa1297bb557174.mockapi.io/api/listas"
let obraExistente = false

let obrasLista = []
let obraEmEdicao = null

function criarBotaoEditar() {
    const botao = document.createElement("button");
    botao.textContent = "Editar";
    botao.type = "button";
    botao.style.marginRight = "5px";
    botao.style.marginLeft = "20px";
    botao.style.width = "55px";
    botao.style.backgroundColor = "#FFDE21";
    return botao;
}

function criarbotaoRemover() {
    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.type = "button";
    botao.style.marginRight = "5px";
    botao.style.marginLeft = "20px";
    botao.style.width = "55px";
    botao.style.backgroundColor = "#dc3e04";
    return botao;
}

form.addEventListener("input", (event) => {
    event.preventDefault();

    const nomeLista = document.getElementById("nome-lista").value;
    const tituloLista = document.getElementById("titulo-lista");

    tituloLista.textContent = nomeLista
});

function aplicandoNota(avaliacao) {
    switch (avaliacao) {
        case "Muito bom": return 1.25;
        case "Bom": return 1;
        case "Mediano": return 0.75;
        case "Ruim": return 0.5;
        default: return 0.25; // Muito ruim
    }
}

function calcularNotaTotal(historia, arte, constancia, musica, avaliacao) {
    return (
        aplicandoNota(historia) +
        aplicandoNota(arte) +
        aplicandoNota(constancia) +
        aplicandoNota(musica) +
        Number(avaliacao)
    );
}

function preencherFormulario(obra) {
    document.getElementById("nome-obra").value = obra.nome;
    document.getElementById("historia").value = obra.historia;
    document.getElementById("arte").value = obra.arte;
    document.getElementById("constancia").value = obra.constancia;
    document.getElementById("trilha-sonora").value = obra.musica;
    document.getElementById("avaliacao").value = obra.avaliacao;
}

function limparFormulario() {
    document.getElementById("nome-obra").value = "";
    document.getElementById("historia").selectedIndex = 0;
    document.getElementById("arte").selectedIndex = 0;
    document.getElementById("constancia").selectedIndex = 0;
    document.getElementById("trilha-sonora").selectedIndex = 0;
    document.getElementById("avaliacao").selectedIndex = 0;
}

function sairDoModoEdicao() {
    obraEmEdicao = null;
    botaoAdicionar.value = "Adicionar";
    document.getElementById("titulo-obra").textContent = "Adicionando Obra"
    limparFormulario();
}

botaoAdicionar.addEventListener("click", (event) => {
    event.preventDefault();
    tbody.innerHTML = '';


    const nomeObra = document.getElementById("nome-obra").value.trim();
    const historia = document.getElementById("historia").value;
    const direcaoDeArte = document.getElementById("arte").value;
    const constancia = document.getElementById("constancia").value;
    const trilhaSonora = document.getElementById("trilha-sonora").value;
    const avaliacao = document.getElementById("avaliacao").value;

    console.log(obrasLista)

    const nomeDuplicado = obrasLista.some(obra =>
        obra.nome.toUpperCase() === nomeObra.toUpperCase() &&
        obra.nome !== obraEmEdicao
    );

    if (!nomeObra) {
        alert("Coloque o nome de uma obra")
        return;
    }

    if (nomeDuplicado) {
        alert(`A obra ${nomeObra} ja existe`)
        return
    }

    const novaObra = {
        nome: nomeObra,
        historia: historia,
        arte: direcaoDeArte,
        constancia: constancia,
        musica: trilhaSonora,
        avaliacao: avaliacao,
        nota: calcularNotaTotal(historia, direcaoDeArte, constancia, trilhaSonora, avaliacao)
    };

    if (obraEmEdicao !== null) {
        // ATUALIZA a obra existente
        const indice = obrasLista.findIndex(obra => obra.nome === obraEmEdicao);
        if (indice !== -1) {
            obrasLista[indice] = novaObra;
        }
    } else {
        // ADICIONA uma obra nova
        obrasLista.push(novaObra);
    }

    sairDoModoEdicao(); // volta o botão para "Adicionar" e limpa o formulário

    obrasLista.forEach(obra => {

        const botaoEditar = criarBotaoEditar();
        const botaoRemover = criarbotaoRemover();

        const linha = tbody.insertRow();
        linha.insertCell().textContent = obra.nome;
        linha.insertCell().textContent = obra.historia;
        linha.insertCell().textContent = obra.arte;
        linha.insertCell().textContent = obra.constancia;
        linha.insertCell().textContent = obra.musica;
        linha.insertCell().textContent = obra.avaliacao;
        linha.insertCell().appendChild(botaoEditar);
        linha.insertCell().appendChild(botaoRemover);

        botaoEditar.addEventListener("click", () => {
            preencherFormulario(obra);
            obraEmEdicao = obra.nome;
            botaoAdicionar.value = "Salvar edição";
            document.getElementById("titulo-obra").textContent = "Editando Obra"
            document.getElementById("nome-obra").focus();
        });

        botaoRemover.addEventListener("click", () => {
            console.log(obra.nome, "Excluida")
            if(!confirm(`Você realmente deseja remover a obra ${obra.nome}?`)){
                return
            }
            obrasLista = obrasLista.filter(item => item.nome !== obra.nome);
            linha.remove(); // remove a linha da tela também
            console.log(obrasLista)
        });
    })

});

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nomeLista = document.getElementById("nome-lista").value.trim();

    let lista = {
        nome: nomeLista,
        obras: obrasLista
    }

    try {
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(lista)
        })

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        alert("Lista salva com sucesso!")

        window.location.reload();

    } catch (erro) {
        console.error("Não foi possivel salvar a lista:", erro);
        alert("Erro em salvar a lista.")
    }

});