# Bedrock UI Manager publishing

The first public test release, [Beta 0.1](https://github.com/KawEduh-dv/Bedrock-UI-Manager/releases/tag/beta-0.1), was published on 4 December 2026. The initial build was 0.8.3-beta.2. The site now offers build 0.8.3-beta.6 for Windows x64, Linux x64, Android ARM64 and macOS Apple Silicon. The Android APK and combined ZIP use revision R2. Earlier builds remain in the release history.

## Publish free release packages

1. Select an approved platform package, verify its executable, contents, signature and license, and confirm support and rollback. Upload only the distribution artifact to an authorized public binary repository or HTTPS origin. Leave the desktop source repository private.
2. Fetch the exact URL from a clean, signed-out session. Check redirect destinations and file content, and record the size and SHA-256. For GitHub distribution use the public asset URL under `releases/download`; automatic source archives are excluded. Confirm the platform and architecture on the actual package. Treat an unsigned build as unsigned.
3. Add one row per package to `src/data/releases.json` with `version`, `date` (YYYY-MM-DD), `channel` (stable/beta), `os` (Windows, Linux, Android, macOS or Multiple for a combined ZIP), `arch`, `kind` (installer/portable/bundle), `filename`, `bytes`, `url`, `sha256`, `signature` (signed, unsigned, beta-signed, ad-hoc or unspecified), and `notes` and `requirements` as PT, EN and ES strings in that order. Add the production download's exact repository downloads prefix or storage directory prefix to `allowedSources`. The build validates these fields. The public origin, hash and actual archive are still verified before editing the manifest.
4. Rebuild on or after the approved date and test the production detail page and download signed out. A genuine beta is labelled and sorts below stable. No release can depend on ads, analytics, a sign-in or a donation.
5. For revocation immediately remove the binary or block URLs at the source, set `revoked: true` in the manifest, rebuild and check navigation, sitemap and caches. Use a known-good version as the replacement only after rechecking its URL and hash.
