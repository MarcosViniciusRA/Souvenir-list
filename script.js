const botaoAdicionar = document.getElementById("adicionar");
const form = document.getElementById("forms");
const tbody = document.getElementById("corpo");
const API_URL = "https://6b0619ac57fa1297bb557174.mockapi.io/api/listas"
let obraExistente = false
let obrasLista = []

const notaMuitoBom = 1.25
const notaBom = 1
const notaMediano = 0.75
const notaRuim = 0.50
const notaMuitoRuim = 0.25
let notaTotal = 0


form.addEventListener("input", ()=>{
    const nomeLista = document.getElementById("nome-lista").value;
    const tituloLista = document.getElementById("titulo-lista");

    tituloLista.textContent= nomeLista
});

botaoAdicionar.addEventListener("click", (event)=>{
    event.preventDefault();
    tbody.innerHTML = '';
    
    const nomeObra = document.getElementById("nome-obra").value.trim();
    const historia = document.getElementById("historia").value;
    const direcaoDeArte = document.getElementById("arte").value;
    const constancia = document.getElementById("constancia").value;
    const trilhaSonora = document.getElementById("trilha-sonora").value;
    const avaliacao = document.getElementById("avaliacao").value;



    if (historia === "Muito bom"){
        notaTotal+= notaMuitoBom
        console.log("Historia", historia, notaMuitoBom)
    }
    else if (historia === "Bom"){
        notaTotal+= notaBom
        console.log("Historia", historia, notaBom)
    }
    else if (historia === "Mediano"){
        notaTotal+=notaMediano
        console.log("Historia", historia, notaMediano)
    }
    else if (historia === "Ruim"){
        notaTotal+=notaRuim
        console.log("Historia", historia, notaRuim)
    }
    else{
        notaTotal+=notaMuitoRuim
        console.log("Historia", historia, notaMuitoRuim)
    }

    if (direcaoDeArte === "Muito bom"){
        notaTotal+= notaMuitoBom
        console.log("Direção de arte", direcaoDeArte, notaMuitoBom)
    }
    else if (direcaoDeArte === "Bom"){
        notaTotal+= notaBom
        console.log("Direção de arte", direcaoDeArte, notaBom)
    }
    else if (direcaoDeArte === "Mediano"){
        notaTotal+=notaMediano
        console.log("Direção de arte", direcaoDeArte, notaMediano)
    }
    else if (direcaoDeArte === "Ruim"){
        notaTotal+=notaRuim
        console.log("Direção de arte", direcaoDeArte, notaRuim)
    }
    else{
        notaTotal+=notaMuitoRuim
        console.log("Direção de arte", direcaoDeArte, notaMuitoRuim)
    }

    if (constancia === "Muito bom"){
        notaTotal+= notaMuitoBom
        console.log("constancia", constancia, notaMuitoBom)
    }
    else if (constancia === "Bom"){
        notaTotal+= notaBom
        console.log("constancia", constancia, notaBom)
    }
    else if (constancia === "Mediano"){
        notaTotal+=notaMediano
        console.log("constancia", constancia, notaMediano)
    }
    else if (constancia === "Ruim"){
        notaTotal+=notaRuim
        console.log("constancia", constancia, notaRuim)
    }
    else{
        notaTotal+=notaMuitoRuim
        console.log("constancia", constancia, notaMuitoRuim)
    }

    if (trilhaSonora === "Muito bom"){
        notaTotal+= notaMuitoBom
        console.log("trilha Sonora", trilhaSonora, notaMuitoBom)
    }
    else if (trilhaSonora === "Bom"){
        notaTotal+= notaBom
        console.log("trilha Sonora", trilhaSonora, notaBom)
    }
    else if (trilhaSonora === "Mediano"){
        notaTotal+=notaMediano
        console.log("trilha Sonora", trilhaSonora, notaMediano)
    }
    else if (trilhaSonora === "Ruim"){
        notaTotal+=notaRuim
        console.log("trilha Sonora", trilhaSonora, notaRuim)
    }
    else{
        notaTotal+=notaMuitoRuim
        console.log("trilha Sonora", notaMuitoRuim)
    }

    console.log("Avaliação:", avaliacao)
    notaTotal+=Number(avaliacao)

    console.log("nota total",notaTotal)
    console.log(obrasLista)
    
    obrasLista.forEach(obra => {
        if(obra.nome.toUpperCase() === nomeObra.toUpperCase()){
            obraExistente = true
        }
    })
    
    if(!nomeObra){
        alert ("Coloque o nome de uma obra")
    }

    else{

        if(obraExistente){
            alert (`A obra ${nomeObra} ja existe`)
            obraExistente = false
        }
        else{
            obrasLista.push(
                {nome:nomeObra,
                 historia:historia,
                 arte:direcaoDeArte,
                 constancia:constancia,
                 musica:trilhaSonora,
                 avaliacao:avaliacao,
                 nota: notaTotal}
            )
        }
    }
    notaTotal=0
    obrasLista.forEach(obra => {
        const linha = tbody.insertRow();
        linha.insertCell().textContent = obra.nome;
        linha.insertCell().textContent = obra.historia;
        linha.insertCell().textContent = obra.arte;
        linha.insertCell().textContent = obra.constancia;
        linha.insertCell().textContent = obra.musica;
        linha.insertCell().textContent = obra.avaliacao;
    })
});

form.addEventListener("submit", async function (event) {
    event.preventDefault();

    const nomeLista = document.getElementById("nome-lista").value.trim();

    let lista = {
        nome: nomeLista,
        obras: obrasLista
    }

    try{
        const resposta = await fetch(API_URL, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(lista)
        })

        if(!resposta.ok){
            throw new Error(`Erro HTTP: ${resposta.status}`);
        }

        alert ("Lista salva com sucesso!")

        window.location.reload();

    } catch (erro){
        console.error("Não foi possivel salvar a lista:", erro);
        alert ("Erro emsalvar a lista.")
    }

});