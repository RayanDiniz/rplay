# RPlay

Plataforma de streaming gratuita e legal: filmes em domínio público e canais ao vivo que oferecem a própria transmissão de graça.

Este repositório junta as ideias antigas do `canaisaovivo` (Web TV) e do `rplay`, com uma regra nova: só entra conteúdo que pode ser exibido sem pagar e sem licença. Nada de listas IPTV, sites de retransmissão ou torrents.

## O que tem agora

- **Filmes:** 8 filmes mudos do acervo da Biblioteca do Congresso dos EUA, cada um com a ficha do acervo e o motivo de estar em domínio público no Brasil e nos EUA.
- **Ao vivo:** a TV Brasil, que leva ao EBC Play, o site oficial e gratuito da emissora. O app já sabe tocar transmissões oficiais do YouTube quando um canal for conferido.
- **Fontes:** uma página que explica as regras de direitos para quem usa o app.

## Estrutura

```
web/                  site em React + Vite + TypeScript
  src/data/filmes.json  catálogo de filmes
  src/data/canais.json  canais ao vivo
  scripts/checar-catalogo.mjs  confere as regras antes de publicar
docs/FONTES.md        como conferir e adicionar um filme ou canal
netlify.toml          publicação na Netlify (pasta web)
```

## Rodar

```
cd web
npm install
npm run dev
```

Antes de publicar: `npm run checar-catalogo` e `npm run build`.

## Próximos passos

1. Conferir e adicionar mais filmes (a lista de candidatos está em `docs/FONTES.md`).
2. Conferir canais com transmissão oficial no YouTube e incorporação liberada.
3. Versão Android, no mesmo esquema dos outros apps da ZinidTech.
