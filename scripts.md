# Scripts

`scripts/verify-public.mjs` checks that the build publishes only the four localized homepages and their assets, with correct language metadata, favicons and no source maps or extra documents; its `listFiles` function recursively lists regular files and rejects symbolic links.

`scripts/test-signup-config.mjs` checks default public webform settings, optional provider overrides and invalid configuration handling.

`src/lib/pictograms.ts` is generated from the approved shared Formiga/ModalShift SVG collection by `icons/source/sync_interfaces.py` in the parent workspace; `drawing` preserves approved vector geometry and paint attributes, and `main` writes identical questionnaire and website registries with a configured synchronization log. `Pictogram.astro` renders those drawings with the set's 24 px grid and 1.5 px stroke. `CardIcon.astro` maps landing-page roles onto the shared collection.
