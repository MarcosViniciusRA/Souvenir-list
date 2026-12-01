const botaoAdicionar = document.getElementById("adicionar");
const form = document.getElementById("forms");
const dadosLista = []

form.addEventListener("input", ()=>{
    const nomeLista = document.getElementById("nome-lista").value;
    const tituloLista = document.getElementById("titulo-lista");

    tituloLista.textContent= nomeLista
});

botaoAdicionar.addEventListener("click", ()=>{
    const nomeObra = document.getElementById("nome-obra").value;
    const historia = document.getElementById("historia").value;
    const direcaoDeArte = document.getElementById("arte").value;
    const constancia = document.getElementById("constancia").value;
    const trilhaSonora = document.getElementById("trilha-sonora").value;
    const avaliacao = document.getElementById("avaliacao").value;

    let dados = []

    dados.push(
        {nome:nomeObra, historia:historia, arte:direcaoDeArte, constancia:constancia, musica:trilhaSonora, avaliacao:avaliacao}
    )

    console.log(dados)

    const tbody = document.getElementById("corpo");

    if(!nomeObra){
        alert ("Coloque o nome de uma obra")
    }
    else{
        dados.forEach(obra => {
            const linha = tbody.insertRow();
            linha.insertCell().textContent = obra.nome;
            linha.insertCell().textContent = obra.historia;
            linha.insertCell().textContent = obra.arte;
            linha.insertCell().textContent = obra.constancia;
            linha.insertCell().textContent = obra.musica;
            linha.insertCell().textContent = obra.avaliacao;
        })
    }
});

form.addEventListener("submit", ()=>{
    const nomeLista = document.getElementById("nome-lista").value;
    const nomeObra = document.getElementById("nome-obra").value;
    const historia = document.getElementById("historia").value
});