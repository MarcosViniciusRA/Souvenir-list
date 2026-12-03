const botaoAdicionar = document.getElementById("adicionar");
const form = document.getElementById("forms");
const tbody = document.getElementById("corpo");
const API_URL = "https://6b0619ac57fa1297bb557174.mockapi.io/api/listas"
let obraExistente = false

let obrasLista = []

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

function criarBotaoExcluir() {
    const botao = document.createElement("button");
    botao.textContent = "Excluir";
    botao.type = "button";
    botao.style.marginRight = "5px";
    botao.style.marginLeft = "20px";
    botao.style.width = "55px";
    botao.style.backgroundColor = "#dc3e04";
    return botao;
}

form.addEventListener("input", () => {
    const nomeLista = document.getElementById("nome-lista").value;
    const tituloLista = document.getElementById("titulo-lista");

    tituloLista.textContent = nomeLista
});

function aplicandoNota(avaliacao) {
    switch (avaliacao) {
        case "Muito bom": return 1.25;
        case "Bom":       return 1;
        case "Mediano":   return 0.75;
        case "Ruim":      return 0.5;
        default:          return 0.25; // Muito ruim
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

botaoAdicionar.addEventListener("click", (event) => {
    event.preventDefault();
    tbody.innerHTML = '';


    const nomeObra = document.getElementById("nome-obra").value.trim();
    const historia = document.getElementById("historia").value;
    const direcaoDeArte = document.getElementById("arte").value;
    const constancia = document.getElementById("constancia").value;
    const trilhaSonora = document.getElementById("trilha-sonora").value;
    const avaliacao = document.getElementById("avaliacao").value;

    console.log("nota total", notaTotal)
    console.log(obrasLista)

    obrasLista.forEach(obra => {
        if (obra.nome.toUpperCase() === nomeObra.toUpperCase()) {
            obraExistente = true
        }
    })

    if (!nomeObra) {
        alert("Coloque o nome de uma obra")
    }

    else {

        if (obraExistente) {
            alert(`A obra ${nomeObra} ja existe`)
            obraExistente = false
        }
        else {
            obrasLista.push(
                {
                    nome: nomeObra,
                    historia: historia,
                    arte: direcaoDeArte,
                    constancia: constancia,
                    musica: trilhaSonora,
                    avaliacao: avaliacao,
                    nota: calcularNotaTotal(historia,direcaoDeArte,constancia,trilhaSonora,avaliacao)
                }
            )
        }
    }

    obrasLista.forEach(obra => {
        
        const botaoEditar = criarBotaoEditar();
        const botaoExcluir = criarBotaoExcluir();
        
        const linha = tbody.insertRow();
        linha.insertCell().textContent = obra.nome;
        linha.insertCell().textContent = obra.historia;
        linha.insertCell().textContent = obra.arte;
        linha.insertCell().textContent = obra.constancia;
        linha.insertCell().textContent = obra.musica;
        linha.insertCell().textContent = obra.avaliacao;
        linha.insertCell().appendChild(botaoEditar);
        linha.insertCell().appendChild(botaoExcluir);

        botaoEditar.addEventListener("click", () => {

        });

        botaoExcluir.addEventListener("click", () => {
            console.log(obra.nome, "Excluida")
            obrasLista = obrasLista.filter(item => item.nome !== obra.nome);
            linha.remove(); // remove a linha da tela também
            console.log(obrasLista)
        });
    })

    notaTotal = 0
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
        alert("Erro emsalvar a lista.")
    }

});