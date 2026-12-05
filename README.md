# Junze Homepage

[Homepage](https://lyo-zjz.github.io/) · [Projects](https://lyo-zjz.github.io/projects/) · [Master Resume](https://lyo-zjz.github.io/master-resume/) · [VueLibre Logos](https://lyo-zjz.github.io/vuelibre/logos/) · [Cartofolio Chinois](https://lyo-zjz.github.io/vuelibre/cartofolio/chinois/)

This is the public source repository for Junze Homepage. The Node server and website sources are in [src](src/), the [Icon Composer masters](design/) contain the Square and Circle project icons, and the [Pages exporter](src/github-pages/) builds the static edition in [site](site/). The standalone origin is [zjz.one](https://zjz.one/).

Read [PROJECT.md](PROJECT.md) and [AGENTS.md](AGENTS.md) for repository ownership. The [project structure](docs/project-structure.md) documents its modules, components and gates.

## Run locally

A fresh checkout includes the released media in the Pages snapshot. From the repository root, restore the assets used by the Node server, then run its tests. This copies only missing, Git-ignored release files.

```sh
git ls-files -- site/project-homepage/ | sed 's|^site/|src/public/|' |
  git check-ignore --stdin | sed 's|^src/public/||' |
  rsync -a --ignore-existing --files-from=- site/ src/public/
npm test
```
