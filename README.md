```markdown
# Rua 013 — Vitrine de skate

Vitrine virtual para apresentar produtos de skate, tênis e acessórios. A página permite navegar por categorias, buscar produtos, consultar preços com desconto e acessar o link de compra.

## Estrutura dos arquivos

```text
index.html
style.css
script.js
```

Os três arquivos devem ficar na mesma pasta. O `index.html` carrega o CSS e o JavaScript.

## Funcionalidades

- Navegação por categorias: **Tênis**, **Acessórios** e **Peças de skate**.
- Busca de produtos pelo nome.
- Cards com imagem, título, preço original, preço com desconto e botão **Comprar**.
- Selo de desconto calculado automaticamente com percentual e ícone de fogo.
- Layout responsivo para desktop, tablet e celular.
- Formulário para adicionar produtos.
- Armazenamento dos produtos adicionados no `localStorage` do navegador.

## Como adicionar produtos no código

Os produtos de exemplo ficam no array `exemplos`, no início de `script.js`. Para incluir um produto, adicione um objeto com esta estrutura:

```js
{
  nome: "Nome do produto",
  categoria: "tenis",
  original: 499.90,
  desconto: 379.90,
  imagem: "https://endereco-da-imagem.jpg",
  url: "https://link-do-produto"
}
```

Categorias aceitas:

- `tenis`
- `acessorios`
- `pecas`

Exemplo de link de compra da Shopee:

```js
url: "https://s.shopee.com.br/9fMzFtKYMj"
```

## Imagens e links de marketplace

Cada produto usa uma URL direta para a imagem. Se a imagem não carregar, o JavaScript tenta exibir uma imagem padrão da categoria.

O formulário tenta obter o título e a imagem do produto a partir do link. Mercado Livre e Shopee podem bloquear essa leitura quando feita diretamente pelo navegador. Se isso acontecer, preencha o título e o link direto da imagem manualmente.

## Armazenamento

Os produtos cadastrados pelo formulário são salvos no `localStorage`. Eles ficam disponíveis somente no mesmo navegador e dispositivo.

Os produtos inseridos no array `exemplos` ficam no código e aparecem para todos os visitantes após a publicação. Para cadastrar produtos por uma tela e compartilhá-los com todos, será necessário integrar um banco de dados e uma API.

## Como executar

1. Coloque `index.html`, `style.css` e `script.js` na mesma pasta.
2. Abra `index.html` no navegador.

## Publicação na Vercel

A vitrine é um site estático e não precisa de banco de dados para funcionar com produtos definidos no código.

1. Envie os arquivos para um repositório Git.
2. Importe o repositório na Vercel.
3. Publique o projeto sem configurar um comando de build.

Quando alterar os produtos ou o visual, envie as mudanças ao repositório para atualizar o site.
```
