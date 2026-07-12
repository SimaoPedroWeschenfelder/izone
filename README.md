# iZone — Loja virtual (React + Vite)

Loja completa de iPhones e consoles: catálogo com filtros, página de produto com
variações de cor/armazenamento, carrinho, **checkout dentro do site** e painel
admin em `/admin` para o lojista cadastrar os próprios produtos.

> Modo demonstração: o pagamento é simulado e os dados vivem em memória.
> Os pontos de migração para gateway/banco real já estão marcados no código.

## Como rodar

```bash
npm install
npm run dev      # abre em http://localhost:5173
npm run build    # gera a versão de produção em /dist
```

## Deploy

- **Netlify**: arraste a pasta do projeto ou conecte o repositório.
  Build command `npm run build`, publish directory `dist`.
  O arquivo `public/_redirects` já resolve as rotas da SPA.
- **Vercel**: importe o repositório e pronto — `vercel.json` já está configurado.

## Estrutura

```
src/
├── config.js            ← nome da loja, WhatsApp, e-mail, parcelas (troque TUDO aqui)
├── data/produtos.js     ← catálogo de demonstração + categorias
├── context/
│   ├── ProductContext.jsx   ← estado dos produtos (ponto de troca por API/banco)
│   └── CartContext.jsx      ← estado do carrinho
├── components/          ← Header, Footer, ProductCard, Filtros, etc.
├── pages/               ← Home, Catalogo, Produto, Carrinho, Checkout, Admin
├── styles/              ← um CSS por área, importados em global.css
└── utils/format.js      ← formatação de preço/parcela
```

## Personalização

- **Nome/contato da loja**: tudo em `src/config.js` (o nome "iZone" só existe lá).
- **Cores e visual**: tokens no `:root` de `src/styles/global.css`.
- **Produtos**: pelo painel `/admin` (memória) ou editando `src/data/produtos.js`.

## Migração para produção (pontos já preparados no código)

1. **Pagamento** — `src/pages/Checkout.jsx`, função `finalizarPedido()`:
   bloco de comentário explica o fluxo com Mercado Pago, Stripe ou PagBank
   (cobrança criada no backend + redirect + webhook).
2. **Banco de dados / API** — `src/context/ProductContext.jsx`: trocar o
   estado inicial e as funções de CRUD por chamadas HTTP. O resto da loja
   não precisa mudar.
3. **Shopify (opcional)** — se um dia migrar, o catálogo em `produtos.js`
   exporta os mesmos campos que um CSV de importação do Shopify usa.
