# Quality assurance

## Evidence

- Build audit checks all 72 localized routes for one main heading, valid internal links and assets, canonical and alternate language metadata, sitemap coverage, no ads in the default build and no CSS or SVG gradients.
- Node tests cover JSON formatting, anchors, launch-date gating in São Paulo, verified release records, advertising consent and aggregates API validation.
- Microsoft Edge tests cover eight viewport widths (320–1920 CSS px), three languages and both themes. The browser checks also exercise keyboard focus, the gallery, live searches, route-preserving language selection, 404 recovery, a 320 CSS px reflow at device scale 2, analytics consent and withdrawal, and both utilities.
- Axe checks run on seven representative routes in both themes at 390 and 1440 CSS px. The resulting 28 screenshots are in the ignored local directory `qa/evidence/site`. Automated checks provide evidence for the tested rules. Screen-reader testing and a full WCAG conformance audit are pending.
- The source research has 17 desktop/mobile screenshot pairs. The research notes identify text-only sources and inaccessible references.

## Launch boundaries

The public beta packages were downloaded anonymously and checked against the published sizes and SHA-256 sums. This website update did not retest application installation or rollback. Ads are disabled while approval and publisher configuration are pending. The site therefore has no measured live ad CLS or production ad traffic. The contact pages link to the owner-supplied Buy Me a Coffee and LivePix addresses. Real-user Core Web Vitals, international legal review and the certified consent platform's production configuration remain independent launch checks for monetization.

## Production verification

The public site answered all 72 sitemap URLs and returned the branded 404 for an unknown route. The Cloudflare Pages response included CSP. The default ads.txt listed no seller, and the pages made no ad requests. In a fresh browser session, visit and page events returned HTTP 204 only after opt-in. After withdrawal, navigation generated no further metrics. The D1 report query ran successfully.

A three-run Edge mobile lab check used a 390 × 844 viewport, 150 ms artificial latency and 4× CPU throttling. LCP was 1.23–1.55 seconds and CLS was 0 in those runs. These are local lab observations, not field percentiles or an INP measurement.
