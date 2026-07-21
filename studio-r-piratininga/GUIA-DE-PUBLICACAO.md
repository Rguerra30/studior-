# Studio R+ Piratininga — Guia de publicação

Este pacote contém o código-fonte completo, as imagens e a versão de produção validada do site.

## Requisitos

- Node.js 20 ou superior
- npm

## Rodar localmente

```bash
npm ci
npm run dev
```

Abra o endereço exibido no terminal.

## Gerar uma nova versão de produção

```bash
npm ci
npm run build
```

O resultado validado será criado na pasta `dist/`.

## Publicação no OpenAI Sites

O arquivo `.openai/hosting.json` mantém a identidade do site já criado. Abra o projeto no Sites e publique um novo checkpoint após qualquer alteração.

## Publicação em outra hospedagem

Este projeto usa Vinext/Vite e gera um Worker compatível com Cloudflare em `dist/server/index.js`. A hospedagem deve aceitar esse formato de execução. Para hospedagens tradicionais que aceitam somente HTML estático, será necessária uma adaptação do projeto.

## Arquivos principais

- `app/page.tsx`: conteúdo e estrutura da página
- `app/globals.css`: identidade visual e responsividade
- `app/layout.tsx`: metadados e SEO
- `public/studio-r-logo.png`: logotipo
- `public/studio-r-hero.png`: imagem principal
- `dist/`: versão de produção validada
- `.openai/hosting.json`: configuração do OpenAI Sites

## Contatos configurados

- WhatsApp: (21) 99890-9952
- Instagram: @_rpilates
- Endereço: Rua Ari Gomes da Silva, 02, Sala 208 — Piratininga, Niterói/RJ

Antes de publicar em outro domínio, revise esses dados e os links em `app/page.tsx`.
