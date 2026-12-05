# GitHub Pages mirror

The mirror contains the homepage, résumé, project directory, Logos catalogue and Cartofolio Chinois explorer. It serves from the root of a static web origin. `zjz.one` remains the production homepage.

Run **Build Pages mirror** in GitHub Actions to refresh and download the verified site. For a local build, start at the repository root:

```sh
git fetch origin refs/heads/github-pages
git archive FETCH_HEAD site | tar -x -C src/github-pages
node src/github-pages/tools/refresh.mjs
node src/github-pages/tools/map-config.mjs
python3 src/github-pages/tools/verify.py src/github-pages/site
```

Use Node 24 and Python 3. The exporter checks assets against their source digests and preserves the previous verified edition if a refresh fails. The generated output is `src/github-pages/site/`. Browser map configuration is fetched from its public origin at packaging time.

The `github-pages` branch holds the original 21 commits and the complete imported edition at `c4ff1ede7a9b4fb8faafbff0b303bc7d44d9d771`, including the original hourly deployment workflow. The public user-site repository currently serves `https://lyo-zjz.github.io/`. Deleting it retires that address.
