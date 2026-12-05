const imagens = {
  tenis: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=700&q=80",
  acessorios: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&w=700&q=80",
  pecas: "https://images.unsplash.com/photo-1520045892732-304bc3ac5d8e?auto=format&fit=crop&w=700&q=80"
};

const exemplos = [
  { nome: "Tênis clássico de skate", categoria: "tenis", original: 499.90, desconto: 379.90, imagem: imagens.tenis, url: "https://www.mercadolivre.com.br/" },
  { nome: "Tênis street para o dia a dia", categoria: "tenis", original: 399.90, desconto: 299.90, imagem: imagens.tenis, url: "https://shopee.com.br/" },
  { nome: "Relógio casual resistente", categoria: "acessorios", original: 249.90, desconto: 189.90, imagem: imagens.acessorios, url: "https://shopee.com.br/" },
  { nome: "Skate completo para street", categoria: "pecas", original: 599.90, desconto: 449.90, imagem: imagens.pecas, url: "https://www.mercadolivre.com.br/" },
  { nome: "Tênis de cano baixo", categoria: "tenis", original: 459.90, desconto: 339.90, imagem: imagens.tenis, url: "https://shopee.com.br/" }
];

const grade = document.querySelector("#grade-produtos");
const dialogo = document.querySelector("#formulario-produto");
const formulario = document.querySelector("#form-produto");
const mensagemVazia = document.querySelector("#mensagem-vazia");

let produtosSalvos = JSON.parse(localStorage.getItem("rua013-produtos") || "[]");
let categoriaAtiva = "todos";

function formatarPreco(valor) {
  return Number(valor).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
}

function criarCard(produto) {
  const desconto = Math.max(
    0,
    Math.round((1 - produto.desconto / produto.original) * 100)
  );

  const card = document.createElement("article");
  card.className = "produto";
  card.dataset.categoria = produto.categoria;

  const imagem = document.createElement("div");
  imagem.className = "imagem-produto";

  const img = document.createElement("img");
  img.src = produto.imagem || imagens[produto.categoria] || imagens.pecas;
  img.alt = produto.nome;
  img.loading = "lazy";
  img.onerror = () => {
    img.src = imagens[produto.categoria] || imagens.pecas;
  };

  const selo = document.createElement("span");
  selo.className = "selo-desconto";
  selo.textContent = `🔥 ${desconto}% OFF`;

  const categoria = document.createElement("span");
  categoria.className = "categoria-produto";
  categoria.textContent = {
    tenis: "Tênis",
    acessorios: "Acessórios",
    pecas: "Peças de skate"
  }[produto.categoria];

  const titulo = document.createElement("h3");
  titulo.textContent = produto.nome;

  const precos = document.createElement("div");
  precos.className = "precos";

  const original = document.createElement("span");
  original.className = "preco-original";
  original.textContent = formatarPreco(produto.original);

  const descontoPreco = document.createElement("span");
  descontoPreco.className = "preco-desconto";
  descontoPreco.textContent = formatarPreco(produto.desconto);

  const comprar = document.createElement("a");
  comprar.className = "botao-comprar";
  comprar.textContent = "Comprar";
  comprar.href = produto.url;
  comprar.target = "_blank";
  comprar.rel = "noopener noreferrer";

  imagem.append(img, selo);
  precos.append(original, descontoPreco);
  card.append(imagem, categoria, titulo, precos, comprar);

  return card;
}

function atualizarVitrine() {
  const busca = document.querySelector("#busca").value
    .trim()
    .toLocaleLowerCase("pt-BR");

  const produtos = [...exemplos, ...produtosSalvos].filter(produto => {
    const categoriaOk =
      categoriaAtiva === "todos" || produto.categoria === categoriaAtiva;
    const buscaOk = produto.nome.toLocaleLowerCase("pt-BR").includes(busca);
    return categoriaOk && buscaOk;
  });

  grade.replaceChildren(...produtos.map(criarCard));
  mensagemVazia.hidden = produtos.length > 0;
}

function selecionarCategoria(categoria) {
  categoriaAtiva = categoria;

  document.querySelectorAll(".filtro").forEach(botao => {
    botao.classList.toggle("ativo", botao.dataset.filter === categoria);
  });

  atualizarVitrine();
}

document.querySelectorAll("[data-filter]").forEach(botao => {
  botao.addEventListener("click", () => {
    selecionarCategoria(botao.dataset.filter);

    document.querySelectorAll(".topo nav a").forEach(link => {
      link.classList.toggle("ativo", link.dataset.filter === botao.dataset.filter);
    });
  });
});

document.querySelector("#busca").addEventListener("input", atualizarVitrine);

function abrirFormulario() {
  dialogo.showModal();
}

document.querySelector("#abrir-formulario").addEventListener("click", abrirFormulario);
document.querySelector("#abrir-formulario-rodape").addEventListener("click", abrirFormulario);
document.querySelector("#fechar-formulario").addEventListener("click", () => dialogo.close());

document.querySelector("#buscar-dados").addEventListener("click", async () => {
  const url = document.querySelector("#url-produto").value.trim();
  const aviso = document.querySelector("#aviso-importacao");

  if (!url) {
    aviso.textContent = "Cole o link do produto primeiro.";
    return;
  }

  try {
    new URL(url);
  } catch {
    aviso.textContent = "Esse link não parece válido.";
    return;
  }

  aviso.textContent = "Tentando buscar título e imagem...";

  try {
    const resposta = await fetch(url);
    if (!resposta.ok) throw new Error("Falha na resposta");

    const html = await resposta.text();
    const documento = new DOMParser().parseFromString(html, "text/html");
    const titulo =
      documento.querySelector('meta[property="og:title"]')?.content ||
      documento.querySelector("title")?.textContent;
    const imagem =
      documento.querySelector('meta[property="og:image"]')?.content;

    if (titulo) document.querySelector("#nome-produto").value = titulo.trim();
    if (imagem) document.querySelector("#imagem-produto").value = imagem;

    aviso.textContent = titulo || imagem
      ? "Dados encontrados. Confira e complete os campos de preço."
      : "Não encontramos os dados. Preencha o título e o link direto da imagem.";
  } catch {
    aviso.textContent =
      "O site bloqueou a leitura pelo navegador (CORS). Preencha título e imagem manualmente.";
  }
});

formulario.addEventListener("submit", event => {
  event.preventDefault();

  const erro = document.querySelector("#erro-formulario");
  const original = Number(document.querySelector("#preco-original").value);
  const desconto = Number(document.querySelector("#preco-desconto").value);
  const url = document.querySelector("#url-produto").value.trim();

  erro.textContent = "";

  if (!formulario.reportValidity()) return;

  if (desconto >= original) {
    erro.textContent = "O preço com desconto precisa ser menor que o original.";
    return;
  }

  try {
    new URL(url);
  } catch {
    erro.textContent = "Informe um link válido do produto.";
    return;
  }

  const produto = {
    nome: document.querySelector("#nome-produto").value.trim(),
    categoria: document.querySelector("#categoria-produto").value,
    imagem: document.querySelector("#imagem-produto").value.trim(),
    original,
    desconto,
    url
  };

  produtosSalvos.unshift(produto);
  localStorage.setItem("rua013-produtos", JSON.stringify(produtosSalvos));

  formulario.reset();
  dialogo.close();
  selecionarCategoria("todos");
});

atualizarVitrine();