const botaoAdicionar = document.getElementById("adicionar");
const botaoFiltrar = document.getElementById("botao-filtro");
const form = document.getElementById("forms");
const tbody = document.getElementById("corpo");
const API_URL = "https://6b0619ac57fa1297bb557174.mockapi.io/api/listas"
let obraExistente = false

let obrasLista = []
let listaFiltrada = null
let listaEmEdicao = null
let listaEmEdicaoId = null
let obraEmEdicao = null

function criarBotaoEditar() {
    const botao = document.createElement("button");
    botao.textContent = "Editar";
    botao.type = "button";
    botao.style.marginRight = "5px";
    botao.style.marginLeft = "20px";
    botao.style.width = "70px";
    botao.style.height = "30px";
    botao.style.backgroundColor = "#c7b02c";
    botao.style.border = "none"
    botao.style.borderRadius = "6px"
    return botao;
}

function criarbotaoRemover() {
    const botao = document.createElement("button");
    botao.textContent = "Remover";
    botao.type = "button";
    botao.style.marginRight = "5px";
    botao.style.marginLeft = "20px";
    botao.style.width = "70px";
    botao.style.height = "30px";
    botao.style.backgroundColor = "#dc3e04";
    botao.style.border = "none"
    botao.style.borderRadius = "6px"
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
        default: return 0.25;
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

function renderizarTabelaObras() {
    tbody.innerHTML = '';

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
        const celulaAcoes = linha.insertCell();
        celulaAcoes.appendChild(botaoEditar);
        celulaAcoes.appendChild(botaoRemover);

        botaoEditar.addEventListener("click", () => {
            preencherFormulario(obra);
            obraEmEdicao = obra.nome;
            botaoAdicionar.value = "Salvar edição";
            document.getElementById("titulo-obra").textContent = "Editando Obra";
            document.getElementById("nome-obra").focus();
        });

        botaoRemover.addEventListener("click", () => {
            if (!confirm(`Você realmente deseja remover a obra ${obra.nome}?`)) {
                return;
            }
            obrasLista = obrasLista.filter(item => item.nome !== obra.nome);
            renderizarTabelaObras();
        });
    });
}

botaoAdicionar.addEventListener("click", (event) => {
    event.preventDefault();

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
        alert("Coloque o nome de uma obra.")
        return;
    }

    if (nomeDuplicado) {
        alert(`A obra ${nomeObra} ja existe.`)
        return;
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
            alert("Edição realizada!")
        }
    } else {
        // ADICIONA uma obra nova
        obrasLista.push(novaObra);
    }

    renderizarTabelaObras();
    sairDoModoEdicao(); // volta o botão para "Adicionar" e limpa o formulário

});

botaoFiltrar.addEventListener("click", async (event) => {
    event.preventDefault();

    const filtro = document.getElementById("filtro").value.trim();

    if (!filtro){
        alert("Digite algo para buscar.")
        return;
    }
    const listas = await carregarListas(filtro);
    renderizarListas(listas ?? []);

    const botaoRemover = criarbotaoRemover();

    document.getElementById("div-filtro").appendChild(botaoRemover).textContent = "Cancelar busca"

    botaoRemover.addEventListener("click", ()=>{
        window.location.reload();
    });
});

async function carregarListas(nomeLista) {
    
    const url = nomeLista ? `${API_URL}?nome=${encodeURIComponent(nomeLista)}`:
                API_URL;
    try {

        const resposta = await fetch(url)

        if (!resposta.ok) {
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        const dados = await resposta.json();
        return dados;

    } catch (erro) {
        console.error("Falha ao buscar dados:", erro.message);
        return null;
    }

}

function editarLista(lista) {
    listaEmEdicaoId = lista.id
    listaEmEdicao = lista.nome;
    obrasLista = [...(lista.obras ?? [])]; // copia, para não alterar o original

    document.getElementById("h2-lista").textContent = "Editando Lista"
    document.getElementById("botao-finalizar").textContent = "Finalizar edição"
    document.getElementById("nome-lista").value = lista.nome;
    document.getElementById("titulo-lista").textContent = lista.nome;

    renderizarTabelaObras();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

async function removerLista(lista) {
    if (!confirm(`Você realmente deseja remover a lista ${lista.nome}?`)){
        return;
    }
    try{
        const resposta = await fetch (`${API_URL}/${lista.id}`, {
            method: "DELETE"
        })

        if (!resposta.ok) {
            throw Error(`Erro HTTP: ${resposta.status}`)
        }

        iniciarListas();
    } catch(erro){
        console.error("Falha ao deleter lista: ", erro.message)
    }
}

function renderizarListas(listas) {

    const container = document.getElementById("container-listas")
    container.innerHTML = "";

    if (listas.length === 0) {
        container.textContent = "Nenhuma lista criada ainda."
        return;
    }

    listas.forEach(lista => {
        const obras = lista.obras ?? [];

        const details = document.createElement("details");

        const summary = document.createElement("summary");
        summary.textContent = `${lista.nome}`;
        details.appendChild(summary);

        if (obras.length === 0) {
            const aviso = document.createElement("p");
            aviso.textContent = "Nenhuma obra nesta lista.";
            details.appendChild(aviso);
        } else {
            const tabela = document.createElement("table");

            // Cabeçalho
            const thead = tabela.createTHead();
            const linhaCabecalho = thead.insertRow();
            ["Nome", "História", "Direção de arte", "Constância", "Trilha sonora", "Avaliação", "Nota"]
                .forEach((titulo) => {
                    const th = document.createElement("th");
                    th.textContent = titulo;
                    linhaCabecalho.appendChild(th);
                });

            // Corpo
            const corpo = tabela.createTBody();
            obras.forEach((obra) => {
                const linha = corpo.insertRow();
                linha.insertCell().textContent = obra.nome;
                linha.insertCell().textContent = obra.historia;
                linha.insertCell().textContent = obra.arte;
                linha.insertCell().textContent = obra.constancia;
                linha.insertCell().textContent = obra.musica;
                linha.insertCell().textContent = obra.avaliacao;
                linha.insertCell().textContent = obra.nota;
            });

            details.appendChild(tabela);
        }
        const botoes = document.createElement("div");
        const botaoEditarLista = criarBotaoEditar();
        const botaoRemoverLista = criarbotaoRemover();

        container.appendChild(details);
        
        
        botoes.appendChild(botaoEditarLista)
        botoes.appendChild(botaoRemoverLista)
        botoes.style.marginTop = "20px"
        botoes.style.marginBottom = "20px"
        details.appendChild(botoes)
        
        botaoEditarLista.addEventListener("click", ()=>{
            editarLista(lista);
        });
        botaoRemoverLista.addEventListener("click", ()=>{
            removerLista(lista);
        });
    });
}

async function iniciarListas() {
    const listas = await carregarListas();
    renderizarListas(listas ?? []);
}

iniciarListas();

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nomeLista = document.getElementById("nome-lista").value.trim();

    const listasExistentes = await carregarListas() ?? [];
    const listaDuplicada = listasExistentes.some(lista =>
        lista.nome.toUpperCase() === nomeLista.toUpperCase() &&
        lista.nome != listaEmEdicao
    );

    if (listaDuplicada) {
        alert(`A lista ${nomeLista} ja existe.`)
        return;
    }

    let lista = {
        nome: nomeLista,
        obras: obrasLista
    }

    try {

        const url = listaEmEdicao ? `${API_URL}/${listaEmEdicaoId}` : API_URL;
        const metodo = listaEmEdicao ? "PUT" : "POST";

        const resposta = await fetch(url, {
            method: metodo,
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