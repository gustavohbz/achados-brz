const produtos = [...document.querySelectorAll(".produto")];
const busca = document.querySelector("#busca");
const mensagemVazia = document.querySelector("#mensagem-vazia");
let categoriaAtiva = "todos";

document.querySelectorAll(".selo-desconto").forEach(selo => {
  const original = Number(selo.dataset.original);
  const preco = Number(selo.dataset.preco);
  const percentual = Math.round((1 - preco / original) * 100);
  selo.textContent = `🔥 ${percentual}% OFF`;
});

function atualizarVitrine() {
  const termo = busca.value.trim().toLocaleLowerCase("pt-BR");
  let visiveis = 0;

  produtos.forEach(produto => {
    const categoriaOk =
      categoriaAtiva === "todos" ||
      produto.dataset.categoria === categoriaAtiva;
    const buscaOk = produto.textContent.toLocaleLowerCase("pt-BR").includes(termo);
    const mostrar = categoriaOk && buscaOk;

    produto.hidden = !mostrar;
    if (mostrar) visiveis++;
  });

  mensagemVazia.hidden = visiveis > 0;
}

document.querySelectorAll("[data-filter]").forEach(botao => {
  botao.addEventListener("click", () => {
    categoriaAtiva = botao.dataset.filter;

    document.querySelectorAll(".filtro").forEach(filtro => {
      filtro.classList.toggle("ativo", filtro === botao);
    });

    document.querySelectorAll(".topo nav a").forEach(link => {
      link.classList.toggle("ativo", link === botao);
    });

    atualizarVitrine();
  });
});

busca.addEventListener("input", atualizarVitrine);
atualizarVitrine();