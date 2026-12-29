# KawEduh

A trilingual portfolio and independent distribution site for Bedrock UI Manager. The site is a static Astro build with an optional Cloudflare Pages Function for first-party analytics.

## Development

Use Node 22.23.4 or newer. The lockfile is committed.

```sh
npm ci
npm run dev
npm test
npm run check
npx playwright install chromium
SITE_BROWSER=chromium npm run test:browser
```

On Windows PowerShell, set `$env:SITE_BROWSER='chromium'` before the browser tests. Omit the variable to use the installed Microsoft Edge. Use `npm run preview` to serve the production bundle locally.

## Cloudflare Pages

Connect only the public `KawEduh-dv/KawEduh_portfolio` repository. Select branch `main`, build command `npm ci && npm run check`, output `dist`, repository root, and a Node version supported by `.node-version`. Set `SITE_URL` to the production HTTPS origin. Enable previews as needed and keep paid services optional. The default origin is `https://kaweduh-portfolio.pages.dev`; update it if the actual production hostname differs.

For a Pages project configured for Direct Upload, a local release can use `npx wrangler pages deploy dist --project-name kaweduh-portfolio --branch main` from the repository root after `npm run check`. Cloudflare documents that a project created with Direct Upload cannot later switch to Git integration. Use the Git connection when the owner wants automatic site deployments from `main`.

Cloudflare serves `dist/_headers` as response rules. Pages Functions handle `/api/metrics`, `/api/addon-feedback`, `/api/skin-ratings` and `/api/admin/comments`. All page routes are static. Cloudflare serves the root `404.html` on unknown routes.

## Maintenance

- Content lives in `src/data`, page components in `src/components`, styles in `src/styles`.
- See [release publishing](RELEASES.md), [monetization and privacy](MONETIZATION.md), [content provenance](CONTENT_INVENTORY.md), [design](DESIGN.md), [research](RESEARCH.md) and [QA](QA_REPORT.md).
- Do not add site credentials, desktop source archives or unrelated binaries to the portfolio. The desktop application is maintained separately.

## Moderação de comentários

As notas aparecem após o envio, e cada navegador pode atualizar sua nota por addon. Os comentários entram na fila de pendentes do [painel de moderação](https://kaweduh-portfolio.pages.dev/admin/). Entre com a senha de administrador e use as filas **Pendentes**, **Aprovados** e **Rejeitados**. Ao apagar um comentário, o painel pede confirmação.

A página pública exibe os 30 comentários aprovados mais recentes. A nota do visitante é independente do comentário. O texto é exibido literalmente, inclusive URLs. A proteção por navegador e o limite de rede reduzem envios repetidos. A sessão do painel expira em oito horas.

Para configurar uma instalação do painel, aplique `db/community-admin.sql` à base de comunidade. Para gerar ou trocar a senha, dê ao script um caminho de arquivo novo fora do repositório e encaminhe o verificador diretamente ao Wrangler:

```powershell
node scripts/admin-credential.mjs 'C:/caminho-local-fora-do-repositorio/senha-do-painel.txt' | npx wrangler pages secret put ADDON_ADMIN_VERIFIER --project-name kaweduh-portfolio
```

O arquivo local contém a senha. Guarde-a no seu gerenciador de senhas e remova o arquivo quando terminar. Ao trocar o verificador, as sessões anteriores perdem o acesso.

A base usa o esquema de `db/community.sql`. O secret `COMMUNITY_RATE_SECRET` é configurado no Cloudflare Pages e protege os identificadores de rede temporários.

## Pacotes de skins

Cadastre cada pacote em `src/data/skin-packs.json` com um slug exclusivo, nome, arquivo, modelo Slim e lista de skins. Cada skin usa um ID estável, nome, número, série, alias, grupo, cor e arquivo PNG. Reserve o identificador `pack` para a nota geral. Em `public/media/skins/<slug>/`, inclua o .mcpack, os PNGs de 64 × 64, as miniaturas `<id>.webp`, a capa `cover.webp` e o banner `banner.webp`. As rotas e o catálogo são gerados nos três idiomas.

Aplique `db/skin-ratings.sql` à base D1 ligada a `COMMUNITY`. A API usa `COMMUNITY_RATE_SECRET` para assinar o identificador de navegador e limitar envios por rede. A nota é única por navegador, pacote e item. Uma nova escolha substitui a anterior. Cada pacote tem sua própria média, independente das notas individuais.
