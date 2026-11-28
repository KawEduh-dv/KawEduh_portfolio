# Monetization and privacy

All downloads and browser tools remain free. Ads are disabled in the initial production configuration. An ad blocker, denial or withdrawal of consent, a missing ad response, and network errors leave the main flows available.

## Policy sources reviewed on 28 November 2026

| Source | Implementation consequence |
| --- | --- |
| [GitHub Acceptable Use Policies](https://docs.github.com/en/site-policy/acceptable-use-policies/github-acceptable-use-policies) and [Pages limits](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) | GitHub holds the site code and CI. Cloudflare Pages serves the site. The desktop repository and its source archives remain private. |
| [Cloudflare terms](https://www.cloudflare.com/terms/) and [Pages limits](https://developers.cloudflare.com/pages/platform/limits/) | Static hosting with the Pages free tier and a function restricted to the optional telemetry route. Keep desktop downloads at an authorized distribution origin. |
| [AdSense policies](https://support.google.com/adsense/answer/48182) and [placement policies](https://support.google.com/adsense/answer/1346295) | Manual ad placement on editorial pages, labelled as advertising. No auto ads, overlays, click incentives, ads next to download controls or artificial traffic. |
| [Google CMP rules](https://support.google.com/adsense/answer/13554116), [responsive sizes](https://support.google.com/adsense/answer/9183363), and [ads.txt](https://support.google.com/adsense/answer/7532444) | Keep ads inactive until approved, require a certified CMP, reserve dimensions at each available width and publish only the actual seller record. |
| [Minecraft Usage Guidelines](https://www.minecraft.net/en-us/usage-guidelines) | Independent branding. Use the author's own project evidence and keep game assets and code outside the site distribution. |
| [LGPD](https://www.planalto.gov.br/ccivil_03/_ato2015-2018/2018/lei/l13709.htm) and [GDPR](https://eur-lex.europa.eu/eli/reg/2016/679/oj/eng) | Minimize stored data, separate optional permissions, honor global privacy signals, provide a privacy notice and withdrawal controls. Confirm the controller's contact, processors, disclosures, retention and applicable legal obligations before activating third parties. This records engineering choices and does not certify legal compliance. |

## Enable AdSense after approval

1. Verify the production domain in the AdSense portal and check its eligibility. Add the issued `pub-…` ID to `src/data/site.json`. This allows crawlers to verify the exact seller via `/ads.txt` while ad serving remains disabled. Avoid fabricated IDs or seller lines.
2. Confirm the Google-certified CMP plan and configure Cookiebot to ask for marketing consent on every supported region, with visible reject and withdraw controls and translations. Enable IAB TCF where required, Google Advertising Products vendor permissions, and configure the correct production hostname.
3. Set `cmpId` to the Cookiebot domain group ID and set the real numeric `article` and `case` slot IDs. Set `approved` and `enabled` only after the domain is approved and the privacy configuration is verified. Auto Ads must remain off in the AdSense dashboard. The site uses manual non-personalized placements and only requests Google resources after affirmative consent. Refusal and GPC/DNT skip ad requests.
4. On an approved staging context, check consent and withdrawal, ad-blocking and no-fill behavior, console/CSP, responsive placement and layout shifts. Use provider debugging and test modes. Do not click or artificially produce impressions on your own ads. For an immediate rollback set `enabled` to false and redeploy.

## Optional analytics on Cloudflare D1

Create a D1 database in the hosting account, apply `db/metrics.sql`, and bind it to production Pages as `METRICS`. Set `SITE_ANALYTICS=true` for both Pages build and Function runtime. Leave it false in preview unless using an isolated database. Rebuild and verify by opting in from an authorized test browser, then check for one tab session and the page event. Revoke from the footer and verify that no further events are posted.

The database has daily aggregate counts per allowlisted identifier. No cookies or visitor identifiers are sent. A sessionStorage flag prevents repeat tab-session events. Counts describe consented browser sessions, page views and clicks leading to distribution, not unique people, completed downloads or installation. Cloudflare itself handles connection metadata as the host. Aggregate cleanup prunes data older than 89 days when a new event is accepted. Schedule separate database housekeeping if a strict maximum wall-clock retention is required on an inactive site.

Run `npx wrangler d1 execute DATABASE --remote --file db/report.sql` as a maintainer for the 30-day totals and the most visited pages. This exposes no public dashboard endpoint. Counts are directional and may include scripted traffic. Keep this telemetry separate from AdSense accounting.

## Voluntary support

Add verified HTTPS destinations for the owner's platform accounts in `supportLinks` with a short platform label. The intended first destination is Buy Me a Coffee once the creator provides the public account URL. These links appear on the contact page. A contribution may not change access to the site, tools or downloads.
