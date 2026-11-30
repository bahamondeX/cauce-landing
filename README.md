# Cauce landing

Bilingual static Nuxt landing for [Cauce](https://github.com/bahamondeX/cauce), a Rust reverse proxy configured in YAML. The site is deployed separately from the proxy and the portfolio at [cauce.oscarbahamonde.com](https://cauce.oscarbahamonde.com/). English is available at `/en`.

```sh
npm ci
npm run dev
npm run typecheck
npm run generate
```

Static output: `.output/public`. For browser tests, install Chromium using `npx playwright install chromium`, then run `npm run test:e2e`.

The benchmark explorer displays the published medians for candidate `3716051` versus NGINX 1.30.8 at 40 and 100 HTTPS connections. Plaintext and 10k connection scenarios show no results because there is no verified paired comparison presented here. Total drained RSS favored NGINX. Config examples are annotated excerpts, not claims of full NGINX feature parity.
