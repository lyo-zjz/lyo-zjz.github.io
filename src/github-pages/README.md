# GitHub Pages mirror

The root `site/` directory contains the verified static homepage, résumé, project directory, Logos catalogue and Cartofolio Chinois explorer published at `https://lyo-zjz.github.io/`. The editable server and homepage sources live in `src/` in this same repository.

**Publish mirror** refreshes and deploys the verified static site hourly, on a push to `main`, or on demand. **Build Pages mirror** produces a verified artifact without deploying it. Run a local refresh from the repository root using Node 24 and Python 3:

```sh
node src/github-pages/tools/refresh.mjs
python3 src/github-pages/tools/verify.py site
node src/github-pages/tools/map-config.mjs
```

The exporter uses the checked-out edition as its previous snapshot, validates downloads against their source digests and preserves that edition if a refresh fails. The public browser map configuration is fetched at packaging time. The `github-pages` branch preserves the original imported edition.
