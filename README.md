# Garrafeira

MVP responsivo para pesquisa e comparação de preços de vinhos e champanhes. Construído apenas com Next.js (App Router), TypeScript e Tailwind CSS.

## Funcionalidades

- Pesquisa por vinho, região ou produtor
- Comparação do preço da garrafa, portes, disponibilidade, entrega e custo final
- Seis lojas de demonstração: Vinatis, Garrafeira Nacional, Millésima, Decántalo, Vinha.pt e Portugal Vineyards
- Favoritos e área «A minha garrafeira»
- Alertas de preço configuráveis
- Histórico de preços simulado
- Carrinho inteligente com recomendação de agrupamento
- Interface responsiva em português de Portugal

> Os produtos, preços, prazos e disponibilidades são dados simulados para demonstração. Não existe ainda ligação às lojas nem processamento de pagamentos.

## Executar no computador

É necessário ter Node.js 20 ou mais recente.

```bash
npm install
npm run dev
```

Abra `http://localhost:3000`.

## Testar a versão de produção

```bash
npm run build
npm start
```

## Publicar no GitHub e Vercel

1. Crie um repositório vazio no GitHub.
2. Extraia o ZIP e envie todos os ficheiros da pasta `garrafeira` para esse repositório.
3. Na Vercel, escolha **Add New → Project**.
4. Importe o repositório do GitHub.
5. Confirme que **Framework Preset** apresenta **Next.js**.
6. Não altere Build Command, Output Directory ou Install Command.
7. Clique em **Deploy**.

A Vercel deteta e publica o projeto automaticamente.
