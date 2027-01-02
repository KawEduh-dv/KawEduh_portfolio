# Monetization and privacy

All downloads and browser tools remain free. One manual display ad can appear at the end of the home page and another at the end of the Bedrock UI Manager download page in each locale. An ad blocker, denial or withdrawal of consent, a missing ad response, and network errors leave the main flows available.

## Policy sources reviewed on 28 November 2026

| Source | Implementation consequence |
| --- | --- |
| [GitHub Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) and [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | GitHub holds the site code and CI. Cloudflare Pages serves the site. The desktop repository and its source archives remain private. |
| [Cloudflare terms](https://www.cloudflare.com/terms/) and [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) | Static hosting with the Pages free tier and a function restricted to the optional telemetry route. Keep desktop downloads at an authorized distribution origin. |
| [AdSense policies](https://support.google.com/adsense/answer/48182) and [placement policies](https://support.google.com/adsense/answer/1346295) | Manual ad placement on editorial pages, labelled as advertising. No auto ads, overlays, click incentives, ads next to download controls or artificial traffic. |
| [Google CMP rules](https://support.google.com/adsense/answer/13554116), [responsive sizes](https://support.google.com/adsense/answer/9183363), and [ads.txt](https://support.google.com/adsense/answer/7532444) | Keep ads inactive until approved, require a certified CMP, reserve dimensions at each available width and publish only the actual seller record. |
| [Minecraft Usage Guidelines](https://www.minecraft.net/en-us/usage-guidelines) | Independent branding. Use the author's own project evidence and keep game assets and code outside the site distribution. |
| [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) and [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) | Minimize stored data, separate optional permissions, honor global privacy signals, provide a privacy notice and withdrawal controls. Confirm the controller's contact, processors, disclosures, retention and applicable legal obligations before activating third parties. This records engineering choices and does not certify legal compliance. |

## AdSense and consent

The domain is approved and the seller is authorized. Keep Auto ads off. The `home` slot in `src/data/site.json` uses the existing responsive display unit 5734869216. The `download` slot uses 9945576967. Set `ads.enabled` to false and rebuild to disable the integration.

The first-party choice (`kaweduh-ad-consent-v1`) is independent of audience measurement. A decline, GPC or DNT skips loading Google. On eligible pages, permission loads the AdSense tag and the published Google Privacy & messaging European message. Only a successful TCF response with GDPR out of scope or the required permissions can request a manual ad. Missing consent data leaves the slot empty. The Google message supports English, Portuguese and Spanish. Revocation is available in privacy preferences, with Google's regional controls on eligible pages.

Run `npm test` and `npx playwright test qa/ads.spec.mjs` after building. Browser tests intercept the Google script to avoid real impressions. Check delivery in AdSense reports. Never generate test clicks on live ads.

## Optional analytics on Cloudflare D1

Create a D1 database in the hosting account, apply `db/metrics.sql`, and bind it to production Pages as `METRICS`. Set `SITE_ANALYTICS=true` for both Pages build and Function runtime. Leave it false in preview unless using an isolated database. Rebuild and verify by opting in from an authorized test browser, then check for one tab session and the page event. Revoke from the footer and verify that no further events are posted.

The database has daily aggregate counts per allowlisted identifier. No cookies or visitor identifiers are sent. A sessionStorage flag prevents repeat tab-session events. Counts describe consented browser sessions, page views and clicks leading to distribution, not unique people, completed downloads or installation. Cloudflare itself handles connection metadata as the host. Aggregate cleanup prunes data older than 89 days when a new event is accepted. Schedule separate database housekeeping if a strict maximum wall-clock retention is required on an inactive site.

Run `npx wrangler d1 execute DATABASE --remote --file db/report.sql` as a maintainer for the 30-day totals and the most visited pages. This exposes no public dashboard endpoint. Counts are directional and may include scripted traffic. Keep this telemetry separate from AdSense accounting.

## Voluntary support

Add verified HTTPS destinations for the owner's platform accounts in `supportLinks` with a short platform label. Buy Me a Coffee and LivePix use public URLs provided by the owner. These links appear on the contact page. A contribution may not change access to the site, tools or downloads.
