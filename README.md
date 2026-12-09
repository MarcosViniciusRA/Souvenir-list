# Souvenir List

Aplicação web para criar listas de obras (animes, filmes, séries, livros…) e avaliar cada obra por critérios como história, direção de arte, constância e trilha sonora. Cada obra recebe uma nota final calculada automaticamente.

Projeto Individual — Técnico em Informática para Internet · Módulo II
UCs: Codificação para Front-End · Interação com APIs

## Links

- **Projeto no mockapi.io:** https://6b0619ac57fa1297bb557174.mockapi.io/api/
- **Endpoint do recurso:** `https://6b0619ac57fa1297bb557174.mockapi.io/api/listas`
- **Coleção Postman:** [`docs/souvenir-list.postman_collection.json`](docs/Souvenir list Collection.postman_collection.json)

## Tema e campos

**Tema:** coleção de obras avaliadas (listas de souvenirs de entretenimento).
**Recurso no mockapi.io:** `listas`. Cada lista contém várias obras.

### Recurso `listas`

| Campo   | Tipo            | Descrição                          |
| ------- | --------------- | ---------------------------------- |
| `id`    | string          | Gerado automaticamente pela API    |
| `nome`  | string          | Nome da lista                      |
| `obras` | array de objeto | Obras da lista (estrutura abaixo)  |

### Objeto `obra` (item dentro de `obras`)

| Campo        | Tipo                | Opções (categoria)                                      |
| ------------ | ------------------- | ------------------------------------------------------- |
| `nome`       | string              | —                                                       |
| `historia`   | string (categoria)  | Muito bom, Bom, Mediano, Ruim, Muito ruim               |
| `arte`       | string (categoria)  | Muito bom, Bom, Mediano, Ruim, Muito ruim               |
| `constancia` | string (categoria)  | Muito bom, Bom, Mediano, Ruim, Muito ruim               |
| `musica`     | string (categoria)  | Muito bom, Bom, Mediano, Ruim, Muito ruim               |
| `avaliacao`  | número (1 a 5)      | 5, 4, 3, 2, 1                                           |
| `nota`       | número              | Calculada pela aplicação (0 a 10), não digitada         |

> Nenhum dado pessoal ou sensível é armazenado. A API do mockapi.io é pública.

### Cálculo da nota

Cada critério de categoria vale pontos: Muito bom = 1,25 · Bom = 1 · Mediano = 0,75 · Ruim = 0,5 · Muito ruim = 0,25.

`nota = história + arte + constância + trilha sonora + avaliação`

## Funcionalidades

- **Listar:** ao abrir a página, todas as listas são carregadas da API (GET).
- **Cadastrar:** monta-se uma lista adicionando obras e, ao finalizar, ela é criada (POST).
- **Editar:** o botão "Editar" carrega a lista no formulário e salva as alterações (PUT).
- **Excluir:** o botão "Remover" apaga a lista (DELETE) após confirmação.
- **Filtrar:** busca de listas pelo nome.
- **Informação calculada:** nota total de cada obra.

## Requisições da API

| # | Operação        | Método | URL                  | Corpo |
| - | --------------- | ------ | -------------------- | ----- |
| 1 | Listar todas    | GET    | `/listas`            | —     |
| 2 | Buscar por `id` | GET    | `/listas/:id`        | —     |
| 3 | Criar           | POST   | `/listas`            | JSON  |
| 4 | Atualizar       | PUT    | `/listas/:id`        | JSON  |
| 5 | Excluir         | DELETE | `/listas/:id`        | —     |

Exemplo de corpo (POST/PUT):

```json
{
  "nome": "Animes 2026",
  "obras": [
    {
      "nome": "Exemplo",
      "historia": "Muito bom",
      "arte": "Bom",
      "constancia": "Bom",
      "musica": "Mediano",
      "avaliacao": 4,
      "nota": 7.75
    }
  ]
}
```

O mockapi.io não suporta PATCH, por isso a atualização usa PUT.

## Tecnologias

- HTML5 semântico
- CSS3
- JavaScript puro (sem frameworks e sem classes)
- `fetch` para comunicação com a API
- mockapi.io (API) e Postman (documentação)

## Estrutura do projeto

```
projeto-individual/
├── index.html
├── css/style.css
├── js/script.js
├── docs/               # coleção Postman (.json)
└── README.md
```

## Como abrir

1. Clone o repositório:
   ```bash
   git clone https://github.com/MarcosViniciusRA/Souvenir-list.git
   ```
2. Abra o arquivo `index.html` no navegador (ou use a extensão Live Server do VS Code).
3. É necessário ter conexão com a internet para acessar a API.

## Autor

Marcos Vinicius
