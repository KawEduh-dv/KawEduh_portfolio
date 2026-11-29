# PokéVox wiki

The catalogue is a snapshot of the local PokéVox development behavior and resource packs reviewed on 29 November 2026. It covers all 21 registered client species. Species entries are generated in Portuguese, English and Spanish. The two existing pack translations supply the original descriptions. The Spanish pages use a localized summary where the pack has no Spanish record. Game-specific identifiers are preserved as identifiers.

The public site receives a sanitized catalogue and rendered WebP files. The raw pack, geometry, textures and sound recordings remain outside this repository. The cry field identifies a declared sound event. Ditto has no dedicated recording in the sound definitions inspected. The three particle-only clip previews are marked as static reference poses.

The gallery has seven stationary angles per variant. The previews use the pack's bone keyframes and orthographic projection. Their rendition approximates interpolation and textures and does not emulate Molang conditions, texture switching, shaders, particles or event timing in Minecraft. Aliases referencing the same source clip share a preview. Ditto’s borrowed animations use their original species preview.

## Refresh locally

Use an isolated evidence directory outside the public outputs. The indexer needs Acorn available locally (`POKEVOX_ACORN` can point to an existing local package). The renderer needs Python, Pillow and NumPy.

1. Run `node scripts/pokevox-index.mjs <behavior-pack> <resource-pack> <private-index.json>`.
2. Run `python scripts/pokevox-render.py <resource-pack> <staging-media-directory> <private-index.json>`.
3. Run `python scripts/pokevox-public.py <private-index.json> <staging-media-directory> <public-catalogue.json>`. This checks every angle and referenced clip and drops source model and texture paths. Review staged media and replace the wiki outputs after validation.
4. Build with `npm run check` and run `npm run test:browser -- pokevox.spec.mjs`.

The pack’s declared presence is catalogue evidence, independent of an in-game test. There are no downloads of the add-on or its source on the wiki.
