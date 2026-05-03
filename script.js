//  B.1. DEFINIÇÃO DOS DADOS (JSON)

const catalogo = [{
        id: 1,
        titulo: "One Piece",
        tipo: "serie",
        ano: 2003,
        generos: ["aventura", "drama"],
        nota: 10.0,
        assistido: true,
    },
    {
        id: 2,
        titulo: "Breaking Bad",
        tipo: "serie",
        ano: 2008,
        generos: ["drama", "crime"],
        nota: 9.5,
        assistido: true,
    },
    {
        id: 3,
        titulo: "The chosen",
        tipo: "serie",
        ano: 2017,
        generos: ["religioso", "drama"],
        nota: 9.0,
        assistido: false,
    },
    {
        id: 4,
        titulo: "Juntos e misturados",
        tipo: "filme",
        ano: 2014,
        generos: ["comédia", "romance"],
        nota: 8.7,
        assistido: true,
    },
    {
        id: 5,
        titulo: "Parasita",
        tipo: "filme",
        ano: 2019,
        generos: ["thriller", "drama"],
        nota: 8.6,
        assistido: false,
    },
    {
        id: 6,
        titulo: "Chernobyl",
        tipo: "serie",
        ano: 2019,
        generos: ["drama historico", "thriller"],
        nota: 9.4,
        assistido: false,
    },
];

//  B.2. ACESSO E LEITURA DOS DADOS

console.log("CATALOGO COMPLETO:");
console.log(catalogo);

console.log("\nAcesso direto:");
console.log("Titulo do primeiro item:", catalogo[0].titulo);

const ultimoItem = catalogo[catalogo.length - 1];
console.log("Ano do ultimo item:", ultimoItem.ano);

const terceiroItem = catalogo[2];
if (terceiroItem.generos.length >= 2) {
    console.log("Segundo genero do terceiro item:", terceiroItem.generos[1]);
} else {
    console.log(
        `O terceiro item ("${terceiroItem.titulo}") tem apenas 1 genero: "${terceiroItem.generos[0]}". Nao ha segundo genero.`
    );
}

//  B.3. ITERAÇÕES COM ITERATORS

// A) forEach listagem de titulos
console.log("\nLISTAGEM COM forEach");
catalogo.forEach((item) => {
    console.log(`- [${item.tipo}] ${item.titulo} (${item.ano})`);
});

// B) map titulos em caixa alta
console.log("\nB) TRANSFORMAÇÃO COM map");
const titulosEmCaixaAlta = catalogo.map((item) => item.titulo.toUpperCase());
console.log("Titulos em maiusculo:", titulosEmCaixaAlta);

// C) filter nao assistidos
console.log("\nC) SELECAO COM filter");
const naoAssistidos = catalogo.filter((item) => item.assistido === false);
console.log(`Quantidade de itens não assistidos: ${naoAssistidos.length}`);
console.log("Itens não assistidos:", naoAssistidos.map((i) => i.titulo));

// D) find primeiro item com nota >= 9
console.log("\nD) BUSCA COM find");
const destaqueNota = catalogo.find((item) => item.nota >= 9);
if (destaqueNota) {
    console.log(
        `Primeiro item com nota >= 9: "${destaqueNota.titulo}" — nota: ${destaqueNota.nota}`
    );
} else {
    console.log("Nenhum item com nota maior ou igual a 9 encontrado.");
}

// E) reduce medias de notas
console.log("\nE) AGREGACAO COM reduce");

const somaGeral = catalogo.reduce((acc, item) => acc + item.nota, 0);
const mediaGeral = somaGeral / catalogo.length;

const assistidos = catalogo.filter((item) => item.assistido === true);
const somaAssistidos = assistidos.reduce((acc, item) => acc + item.nota, 0);

let mediaAssistidos;
if (assistidos.length > 0) {
    mediaAssistidos = somaAssistidos / assistidos.length;
} else {
    mediaAssistidos = 0;
}

console.log(`Media geral das notas: ${mediaGeral.toFixed(2)}`);
console.log(`Media das notas dos assistidos: ${mediaAssistidos.toFixed(2)}`);

// F) some e every checagens
console.log("\nF) CHECAGENS COM some E every");

const temAntigoSome = catalogo.some((item) => item.ano < 2000);
if (temAntigoSome) {
    console.log("Existe algum item com ano < 2000? Sim");
} else {
    console.log("Existe algum item com ano < 2000? Nao");
}

const todosTemGeneroEvery = catalogo.every((item) => item.generos.length >= 1);
if (todosTemGeneroEvery) {
    console.log("Todos os itens tem ao menos 1 genero? Sim");
} else {
    console.log("Todos os itens tem ao menos 1 genero? Nao");
}

// B.4. SAIDA NA TELA (DOM)
const totalFilmes = catalogo.filter((i) => i.tipo === "filme").length;
const totalSeries = catalogo.filter((i) => i.tipo === "serie").length;

// top 3 por nota
const top3 = [...catalogo]
    .sort((a, b) => b.nota - a.nota)
    .slice(0, 3);

const medalhas = ["🥇", "🥈", "🥉"];

const rankingLinhas = top3
    .map((item, i) => {
        let badgeClasse;
        if (item.tipo === "filme") {
            badgeClasse = "bg-primary";
        } else {
            badgeClasse = "bg-warning text-dark";
        }

        return `
<tr>
<td>${medalhas[i]}</td>
<td>${item.titulo}</td>
<td><span class="badge ${badgeClasse}">${item.tipo}</span></td>
<td><strong>${item.nota.toFixed(1)}</strong></td>
</tr>`;
    })
    .join("");

const output = document.getElementById("output");

output.innerHTML = `
<h5 class="mb-3 text-secondary">Visão Geral</h5>
<div class="row g-3 mb-4">
<div class="col-6 col-md-4 col-lg-2">
<div class="card text-center h-100">
<div class="card-body">
<div class="fs-1 fw-bold text-primary">${catalogo.length}</div>
<div class="text-muted small">Total de itens</div>
</div>
</div>
</div>
<div class="col-6 col-md-4 col-lg-2">
<div class="card text-center h-100">
<div class="card-body">
<div class="fs-1 fw-bold text-primary">${totalFilmes}</div>
<div class="text-muted small">Filmes</div>
</div>
</div>
</div>
<div class="col-6 col-md-4 col-lg-2">
<div class="card text-center h-100">
<div class="card-body">
<div class="fs-1 fw-bold text-warning">${totalSeries}</div>
<div class="text-muted small">Séries</div>
</div>
</div>
</div>
<div class="col-6 col-md-4 col-lg-2">
<div class="card text-center h-100">
<div class="card-body">
<div class="fs-1 fw-bold text-danger">${naoAssistidos.length}</div>
<div class="text-muted small">Não assistidos</div>
</div>
</div>
</div>
<div class="col-6 col-md-4 col-lg-2">
<div class="card text-center h-100">
<div class="card-body">
<div class="fs-1 fw-bold text-success">${mediaGeral.toFixed(2)}</div>
<div class="text-muted small">Média geral</div>
</div>
</div>
</div>
<div class="col-6 col-md-4 col-lg-2">
<div class="card text-center h-100">
<div class="card-body">
<div class="fs-1 fw-bold text-success">${mediaAssistidos.toFixed(2)}</div>
<div class="text-muted small">Média assistidos</div>
</div>
</div>
</div>
</div>

<h5 class="mb-3 text-secondary">Top 3 — Maiores Notas</h5>
<div class="card mb-4">
<div class="card-body p-0">
<table class="table table-hover mb-0">
<thead class="table-dark">
<tr>
<th>#</th>
<th>Título</th>
<th>Tipo</th>
<th>Nota</th>
</tr>
</thead>
<tbody>
${rankingLinhas}
</tbody>
</table>
</div>
</div>

<h5 class="mb-3 text-secondary">Checagens</h5>
<div class="row g-3">
<div class="col-md-6" id="checagem-antigo"></div>
<div class="col-md-6" id="checagem-genero"></div>
</div>
`;

if (temAntigoSome) {
    document.getElementById("checagem-antigo").innerHTML =
        '<div class="alert alert-success mb-0"><strong>Algum item anterior a 2000?</strong><br>Sim</div>';
} else {
    document.getElementById("checagem-antigo").innerHTML =
        '<div class="alert alert-warning mb-0"><strong>Algum item anterior a 2000?</strong><br>Nao</div>';
}

if (todosTemGeneroEvery) {
    document.getElementById("checagem-genero").innerHTML =
        '<div class="alert alert-success mb-0"><strong>Todos têm ao menos 1 gênero?</strong><br>Sim</div>';
} else {
    document.getElementById("checagem-genero").innerHTML =
        '<div class="alert alert-danger mb-0"><strong>Todos têm ao menos 1 gênero?</strong><br>Nao</div>';
}