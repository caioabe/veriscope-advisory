# TODOs

Pendências da auditoria de links (ago/2026). O LinkedIn já aponta para [linkedin.com/in/gu-ferreira](https://www.linkedin.com/in/gu-ferreira/).

## Precisa de ação fora do código

- [ ] Registrar o domínio `veriscopeadvisory.com` (hoje não existe; DNS não resolve). Sem isso, canonical, Open Graph e e-mail não funcionam.
- [ ] Configurar DNS + MX + caixa `contato@veriscopeadvisory.com`. O site já usa esse endereço no footer, na seção de contato e no formulário (`mailto:`).
- [ ] Criar (ou localizar) a agenda real no Calendly e substituir o placeholder `https://calendly.com/` em `src/data/site.ts` (`CALENDLY_URL`). Até lá, o link “Agendar pelo Calendly” abre a homepage do Calendly, não uma reunião.
- [ ] Publicar o site (Cloudflare Pages ou equivalente) e apontar o domínio. `astro.config.mjs` já usa `site: "https://veriscopeadvisory.com"`.

## Dá para fazer no código depois

- [ ] Favicon: `src/layouts/Layout.astro` referencia `/favicon.png`, mas o arquivo não existe. Só há `public/favicon.svg` (ícone padrão do Astro, não o logo Veriscope). Gerar PNG/SVG a partir do logo e atualizar o `<link rel="icon">`.
- [ ] Imagem de compartilhamento: `Layout.astro` aponta para `/og.png`, que não existe. Preview em LinkedIn/Twitter/WhatsApp fica quebrado. Criar um OG 1200×630 com a marca e colocar em `public/og.png`.
- [ ] Esconder ou remover o bloco “Agenda / Calendly” em `src/pages/index.astro` até existir URL real — ou renderizar só quando `CALENDLY_URL` não for placeholder.
- [ ] Trocar o `public/favicon.svg` atual (logo Astro) pelo símbolo Veriscope (`src/components/Logo.astro`).
