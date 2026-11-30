# ModalShift

The ModalShift one-page website, available in English, French, German and Italian.

Requires Node.js 22.18 or newer.

```sh
npm ci
npm run dev
```

Open the local URL printed by Astro. The development server stays running while you work.

```sh
npm run test:signup
npm run build
npm run check:public
npm run preview
```

GitHub Actions builds and publishes `main` to https://modalshift.github.io. In repository Settings → Pages, select **GitHub Actions** as the source.

Page text is in `src/i18n/landing.ts` and `src/i18n/ui.ts`; newsletter messages are in `src/i18n/newsletter.ts`. The newsletter uses the public Infomaniak webform configuration in `src/lib/signup.ts`. Confirmation email and validation-page templates are managed in Infomaniak.

Only the four localized homepages are published. Keep private material and account credentials outside this repository. `PUBLIC_` environment values are included in the public build.
