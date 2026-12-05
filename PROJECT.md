# Junze Homepage

## Objective

Personal homepage, projects directory, and project detail pages served at zjz.one.

## Authorities

- GitHub authority: `https://github.com/lyo-zjz/lyo-zjz.github.io.git`
- Sole NAS backup: `win-desktop-codex:N:/Git/lyo-zjz.github.io.git`
- S3: `s3://repos/zjz-homepage/`
- Domain database: none

Resources are declarations only. Their existing owners provision them explicitly.
Workspace selection belongs to the execution owner under Workspace Roots.
The [project structure](docs/project-structure.md) defines Gate and Atom ownership. The bootstrap tasks remain planning inputs.

## Bootstrap modules and tasks

### zjz-homepage-web — Junze Homepage Web

Editorial homepage, Vision & Story scroll choreography, synchronized project demos, directory, and detail pages.


### zjz-homepage-server — Junze Homepage Server

Standalone Node HTTP server, route allowlist, content-hashed UI assets, CSP headers, and single-range MP4/WebP delivery.

- `ZJZHOME-1` — Cut over zjz.one to standalone zjz-homepage service
