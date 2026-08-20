# Veriscope Advisory

Site institucional da Veriscope Advisory — consultoria em Compliance, PLD/FTP e prevenção a crimes financeiros.

## Local

```sh
npm install
npm run dev
```

## Build e Cloudflare Pages

```sh
npm run build
npx wrangler pages deploy dist --project-name=veriscope-advisory
```

No dashboard da Cloudflare: Workers & Pages → Importar o repositório.

| Setting | Value |
| --- | --- |
| Framework | Astro |
| Build command | `npm run build` |
| Build output directory | `dist` |
| Node version | `22` |
