# Junze

[Homepage](https://lyo-zjz.github.io/) · [Projects](https://lyo-zjz.github.io/projects/) · [Master Resume](https://lyo-zjz.github.io/master-resume/) · [VueLibre Logos](https://lyo-zjz.github.io/vuelibre/logos/) · [Cartofolio Chinois](https://lyo-zjz.github.io/vuelibre/cartofolio/chinois/)

Edition 1.2.2. The site directory contains the published mirror. The refresh workflow checks the public homepage and catalogue hourly or on demand, verifies the snapshot, then hands the verified artifact to a separate GitHub Pages deployment job. Search, media, and the embedded catalogue are served from this site.

The Cartofolio project demo and its full-page link open the local Chinois mirror. It serves the explorer UI, versioned brand artwork, hotel room/gallery details, available dining photography and public China catalogue snapshots on Pages. A successful hotel archive keeps its original edition metadata. A missing first edition shows the same unavailable state as the origin; later refreshes preserve the last verified feed during upstream outages. The map SDK, tiles and original photography retain their external providers.

Deployment fetches the public browser SDK configuration directly from the Michelin map service used by Chinois. The build retries transient network errors before uploading the artifact.
