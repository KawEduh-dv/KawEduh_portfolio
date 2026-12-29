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

Cloudflare serves `dist/_headers` as response rules. Pages Functions handle `/api/metrics` and `/api/addon-feedback`. All page routes are static. Cloudflare serves the root `404.html` on unknown routes.

## Maintenance

- Content lives in `src/data`, page components in `src/components`, styles in `src/styles`.
- See [release publishing](RELEASES.md), [monetization and privacy](MONETIZATION.md), [content provenance](CONTENT_INVENTORY.md), [design](DESIGN.md), [research](RESEARCH.md) and [QA](QA_REPORT.md).
- Do not add site credentials, desktop source archives or unrelated binaries to the portfolio. The desktop application is maintained separately.

## Moderação de comentários

As notas aparecem após o envio e cada navegador pode atualizar sua nota por addon. Os comentários começam como pendentes. Para moderar, entre no painel Cloudflare, abra **Workers & Pages → D1 → kaweduh-portfolio-community → Console** e execute:

```sql
SELECT id, addon, display_name, body, created_at
FROM addon_comments
WHERE status = 'pending'
ORDER BY id;
```

Use o ID retornado no lugar de 42. Execute a ação que corresponde à sua decisão.

```sql
UPDATE addon_comments SET status = 'approved' WHERE id = 42;
UPDATE addon_comments SET status = 'rejected' WHERE id = 42;
```

Para excluir um comentário e os dados associados ao envio, execute `DELETE FROM addon_comments WHERE id = 42;`. A página exibe os 30 comentários aprovados mais recentes. O texto é exibido literalmente, inclusive URLs. A proteção por navegador e limite de rede reduz envios repetidos e não autentica a identidade do visitante.

A base usa o esquema de `db/community.sql`. O secret `COMMUNITY_RATE_SECRET` é configurado no Cloudflare Pages e protege os identificadores de rede temporários.
