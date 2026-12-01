# Scripts

`scripts/verify-public.mjs` checks that the build publishes only the four localized homepages and their assets, with correct language metadata, favicons and no source maps or extra documents; its `listFiles` function recursively lists regular files and rejects symbolic links.

`scripts/test-signup-config.mjs` checks default public webform settings, optional provider overrides and invalid configuration handling.
