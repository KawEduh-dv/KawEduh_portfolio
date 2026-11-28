# Bedrock UI Manager publishing

The first public download is announced for **4 December 2026** in the America/Sao_Paulo calendar. Publishing a website build alone does not grant access to the desktop build. A site rebuild after midnight and a verified release entry are both required. If the date has passed and there is no authorized artifact, the UI reports that the file is pending. The initial manifest has zero releases.

## Publish a free Windows build

1. Select an approved Windows package, verify its executable, contents, signature and license, and confirm support and rollback. Upload only the distribution artifact to an authorized public binary repository or HTTPS origin. Leave the desktop source repository private.
2. Fetch the exact URL from a clean, signed-out session. Check redirect destinations and file content, and record the size and SHA-256. For GitHub distribution use the public asset URL under `releases/download`; automatic source archives are excluded. Confirm Windows x64 or ARM64 on the actual archive. Treat an unsigned build as unsigned.
3. Add one row to `src/data/releases.json` with `version`, `date` (YYYY-MM-DD), `channel` (stable/beta), `os` (Windows), `arch`, `kind` (installer/portable/bundle), `filename`, `bytes`, `url`, `sha256`, `signature` (signed/unsigned), and `notes` and `requirements` as PT, EN and ES strings in that order. Add the production download's exact repository downloads prefix or storage directory prefix to `allowedSources`. The build validates these fields. The public origin, hash and actual archive are still verified before editing the manifest.
4. Rebuild on or after the approved date and test the production detail page and download signed out. A genuine beta is labelled and sorts below stable. No release can depend on ads, analytics, a sign-in or a donation.
5. For revocation immediately remove the binary or block URLs at the source, set `revoked: true` in the manifest, rebuild and check navigation, sitemap and caches. Use a known-good version as the replacement only after rechecking its URL and hash.
