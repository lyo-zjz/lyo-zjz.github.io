---
name: Project Structure
revision: 1.0.0
revised_at: 2026-11-30
status: authoritative
source_revision: 8bc2e2b75517ee831a5ae777b5e4721e2e7d4d7f
analysis_model: gpt-6.2-sol
reasoning_effort: xhigh
---

# ZJZ Homepage — Project structure

Serve the ZJZ editorial homepage, projects directory, and project detail pages at zjz.one through the standalone ZJZ Homepage service.

## Boundaries

- The web module owns the reader experience and repository-backed project and preview definitions. The server module owns public routes, HTTP policy, and delivery of site assets and media. There is no domain database.
- The site presents embedded and recorded project demos; it does not own the external project applications or their runtimes. The iOS and watchOS Icon Composer bundles are design assets, not native applications.
- The public HTTP surface is limited to the homepage, directory, declared project details, favicon routes, and admitted /project-homepage/ assets. MP4 and WebP delivery supports single byte ranges, not multipart ranges.
- GitHub is the source authority. The sole NAS backup and S3 repository resource are declarations; provisioning remains with their existing owners, and workspace selection remains with the execution owner.

## Modules and components

### ZJZ Homepage Web

Owns the editorial homepage, Vision & Story scroll choreography, synchronized project demos, directory, and detail pages. [zjz-homepage-web](../project.catalog.json#L466). [project.blueprint.json](../project.blueprint.json).

#### Homepage Editorial Document

Owns the shared homepage document and the visual presentation of About, Projects, Story, and Index. [homepage-editorial](../project.catalog.json#L483). [index.html](../src/public/project-homepage/index.html).

Gate coverage · [editorial-homepage-review (2)](../project.catalog.json#L43)

#### Top Bar

Owns the reader-facing Top Bar and the navigation it exposes. [top-bar](../project.catalog.json#L493). [top-bar.mjs](../src/public/project-homepage/top-bar.mjs).

Gate coverage · [editorial-homepage-review (1)](../project.catalog.json#L67)

#### Glasswork Optics

Owns lens and refraction behavior and its use with the Top Bar backdrop. [glasswork-optics](../project.catalog.json#L503). [lens.mjs](../src/public/project-homepage/glasswork/lens.mjs).

Gate coverage · [editorial-homepage-review (1)](../project.catalog.json#L79)

#### Vision & Story Scroll Choreography

Owns the scroll-driven Vision & Story scene states and their connection to the homepage scroll runtime. [vision-story-scroll](../project.catalog.json#L513). [app.mjs](../src/public/project-homepage/app.mjs).

Gate coverage · [editorial-homepage-review (1)](../project.catalog.json#L91)

#### Projects Directory

Owns the reader-facing directory and the handoff from each entry to its project detail URL. [projects-directory](../project.catalog.json#L523). [directory.mjs](../src/public/project-homepage/directory.mjs).

Gate coverage · [project-discovery-review (1)](../project.catalog.json#L111)

#### Project Detail Pages

Owns the project-specific detail presentation at declared project URLs. [project-detail-pages](../project.catalog.json#L533). [detail.css](../src/public/project-homepage/detail.css).

Gate coverage · [project-discovery-review (1)](../project.catalog.json#L123)

#### Project Preview Records

Owns the repository-defined preview contract: an embed target or a video and its associated poster for the viewer to present. [project-preview-records](../project.catalog.json#L543). [project-pages.mjs](../src/project-pages.mjs).

Gate coverage · [resource-and-data-boundary (1)](../project.catalog.json#L23) · [project-preview-review (2)](../project.catalog.json#L143)

#### Project Demo Viewer

Owns embedded and recorded preview presentation, media loading, and synchronization with the homepage's project state. [project-demo-viewer](../project.catalog.json#L553). [project-viewer.mjs](../src/public/project-homepage/project-viewer.mjs).

Gate coverage · [project-preview-review (5)](../project.catalog.json#L167)

#### Platform Icons and Browser Identity

Owns the Square iOS and Circle watchOS Icon Composer designs and the rendered pages' references to the published circle favicon. [brand-artwork](../project.catalog.json#L563). [zjz-homepage.md](operations/zjz-homepage.md).

Gate coverage · [platform-and-browser-identity (3)](../project.catalog.json#L235)

### ZJZ Homepage Server

Owns the standalone Node HTTP service, public route allowlist, content-hashed UI assets, CSP headers, and single-range MP4/WebP delivery. [zjz-homepage-server](../project.catalog.json#L476). [PROJECT.md](../PROJECT.md).

Gate coverage · [resource-and-data-boundary (1)](../project.catalog.json#L11) · [zjz-one-standalone-cutover (1)](../project.catalog.json#L447)

#### Standalone Node HTTP Service

Owns the Node listener and the handoff of HTTP requests and handler responses, including the service endpoint used for zjz.one delivery. [standalone-http](../project.catalog.json#L573). [http.mjs](../src/http.mjs).

Gate coverage · [standalone-http-routing (1)](../project.catalog.json#L291) · [zjz-one-standalone-cutover (1)](../project.catalog.json#L435)

#### Public Route Allowlist

Owns admission of page, favicon, and asset routes and rejection of paths outside the public site surface. [public-route-allowlist](../project.catalog.json#L583). [handler.mjs](../src/handler.mjs).

Gate coverage · [platform-and-browser-identity (1)](../project.catalog.json#L271) · [standalone-http-routing (2)](../project.catalog.json#L303)

#### Content-Hashed UI Assets

Owns content-derived UI asset references and their resolution to the bytes used by the browser. [ui-asset-identity](../project.catalog.json#L593). [ui-assets.mjs](../src/ui-assets.mjs).

Gate coverage · [ui-assets-and-page-policy (2)](../project.catalog.json#L335)

#### Page Content Security Policy

Owns the Content-Security-Policy header delivered with public HTML documents. [page-content-policy](../project.catalog.json#L603). [handler.mjs](../src/handler.mjs).

Gate coverage · [ui-assets-and-page-policy (1)](../project.catalog.json#L359)

#### MP4 and WebP Byte Delivery

Owns full and single-range responses for published MP4 and WebP assets, including unsatisfiable range handling. [media-byte-delivery](../project.catalog.json#L613). [static-asset.mjs](../src/static-asset.mjs).

Gate coverage · [media-byte-range-contract (4)](../project.catalog.json#L379)

## Gates and atomic acceptance conditions

### Repository Authority and Data Boundary

Solution · 2 atoms · [`resource-and-data-boundary`](../project.catalog.json#L5)

The project declarations identify source and backup ownership without assigning provisioning to the site or introducing a domain database.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| ZJZ Homepage Server | [Repository resources have explicit roles and provisioning owners](../project.catalog.json#L11) | Inspect the declarations for GitHub source authority, one NAS backup, and the S3 repository resource; verify that provisioning remains with the existing resource owners. [PROJECT.md](../PROJECT.md) |
| Project Preview Records | [Project content has no domain database dependency](../project.catalog.json#L23) | Verify that the blueprint marks the domain database as not required and that the preview definitions are supplied by repository records rather than a database. [project.blueprint.json](../project.blueprint.json) |

### Editorial Homepage and Scroll Review

Review · 5 atoms · [`editorial-homepage-review`](../project.catalog.json#L37)

The homepage presents its reader sections and Top Bar, preserves the Projects visual treatment, and displays the authored glass and scroll behavior.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Homepage Editorial Document | [The homepage presents About, Projects, Story, and Index](../project.catalog.json#L43) | Traverse the rendered homepage and locate reader-visible content for About, Projects, Story, and Index. [index.html](../src/public/project-homepage/index.html) |
| Homepage Editorial Document | [The Projects presentation uses the documented palette](../project.catalog.json#L55) | Inspect the rendered Projects treatment for #F0F1F4 and confirm that #091423 is used for the documented ink. [zjz-homepage.md](operations/zjz-homepage.md) |
| Top Bar | [The Top Bar exposes working reader navigation](../project.catalog.json#L67) | Confirm the Top Bar renders and that each navigation control it exposes reaches its declared page or in-page target. [top-bar.mjs](../src/public/project-homepage/top-bar.mjs) |
| Glasswork Optics | [The glass surface refracts its backdrop](../project.catalog.json#L79) | Compare the glass treatment over two visibly different portions of the backdrop; the refracted content changes with the backdrop and stays within the authored glass surface. [refract.mjs](../src/public/project-homepage/glasswork/refract.mjs) |
| Vision & Story Scroll Choreography | [Vision & Story scene changes follow scroll progress](../project.catalog.json#L91) | Observe the rendered scenes at the start, inside, and end of their authored scroll ranges; verify that the visible states follow the corresponding scroll positions. [app.mjs](../src/public/project-homepage/app.mjs) |

### Project Directory and Detail Review

Review · 2 atoms · [`project-discovery-review`](../project.catalog.json#L105)

A reader can choose a project from the directory and reach a detail page that identifies the same project, including by direct URL.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Projects Directory | [Directory entries link to their corresponding details](../project.catalog.json#L111) | Follow each rendered project entry and compare the destination project identity with the entry label. [directory.mjs](../src/public/project-homepage/directory.mjs) |
| Project Detail Pages | [Declared detail URLs work without prior homepage navigation](../project.catalog.json#L123) | Open a declared project detail URL in a fresh browser context and verify that its heading and detail content identify the requested project rather than the homepage or directory. [project-pages.mjs](../src/project-pages.mjs) |

### Project Preview Contract and Presentation

Review · 7 atoms · [`project-preview-review`](../project.catalog.json#L137)

The viewer presents the configured embed or video, preserves the documented showcase presentation, and changes demos with the active homepage project.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Project Preview Records | [Logos declares an embedded preview](../project.catalog.json#L143) | Inspect the Logos project record for a configured previewEmbed target. [project-pages.mjs](../src/project-pages.mjs) |
| Project Preview Records | [Student Archives and Nodus declare matching video and poster assets](../project.catalog.json#L155) | Verify that the previewVideo records reference the documented project-student-archives and project-nodus MP4s and their same-name WebP posters under /project-homepage/. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The Logos viewer uses the configured embed target](../project.catalog.json#L167) | Open the Logos preview and verify that the rendered embed requests its previewEmbed target rather than a local MP4 and is not blocked by the page's CSP. [project-viewer.mjs](../src/public/project-homepage/project-viewer.mjs) |
| Project Demo Viewer | [Recorded previews show their declared poster and video](../project.catalog.json#L179) | Observe a video preview before playback and after playback starts; the resting image is the declared WebP poster and the playing media is the paired MP4. [media-loader.mjs](../src/public/project-homepage/media-loader.mjs) |
| Project Demo Viewer | [The named recorded showcases retain their 16:9 format](../project.catalog.json#L191) | Inspect the Student Archives, Nodus, and iOS OTA videos and verify that their displayed video frames are 16:9. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [Student Archives and Nodus show their documented demo subjects](../project.catalog.json#L203) | Verify that the Student Archives clip shows both Black Hole and Saved Paper Files, and that the Nodus clip shows the four-device iPhone 18 Pro Max showcase. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The visible demo tracks the active homepage project](../project.catalog.json#L215) | Move between two authored Projects states and verify at each settled state that the visible demo belongs to the displayed project, not the preceding one. [project-viewer.mjs](../src/public/project-homepage/project-viewer.mjs) |

### Platform Icon and Browser Identity Review

Review · 4 atoms · [`platform-and-browser-identity`](../project.catalog.json#L229)

The native icon bundles preserve their distinct saved designs, and all public page types use the published circle favicon.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Platform Icons and Browser Identity | [The Square iOS icon matches its saved design contract](../project.catalog.json#L235) | Inspect the Square bundle for the white zjz monogram on #000000 at 0.7861514 lettermark sizing, with inside specular lighting, refraction depth 0.64, and strength −0.14. [icon.json](../design/zjz-homepage.icon/icon.json) |
| Platform Icons and Browser Identity | [The Circle watchOS icon retains its own artwork and optical settings](../project.catalog.json#L247) | Inspect the Circle bundle for the white zjz monogram on #000000 and its own saved optics; verify the documented native ictool matte calibration uses scale 1.066. [icon.json](../design/zjz-homepage-circle.icon/icon.json) |
| Platform Icons and Browser Identity | [Homepage, directory, and detail documents link the circle favicon](../project.catalog.json#L259) | Inspect the rendered icon link on the homepage, directory, and a project detail page; each must resolve to the published circle SVG. [zjz-homepage.md](operations/zjz-homepage.md) |
| Public Route Allowlist | [Both admitted favicon routes return the circle SVG](../project.catalog.json#L271) | Request /favicon.svg and /project-homepage/favicon.svg; both return the published ZJZ circle artwork as image/svg+xml. [zjz-homepage.md](operations/zjz-homepage.md) |

### Standalone HTTP and Public Route Contract

Execution · 3 atoms · [`standalone-http-routing`](../project.catalog.json#L285)

The Node service delivers the handler's responses, serves admitted documents as HTML, and keeps unlisted paths outside the public surface.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Standalone Node HTTP Service | [The standalone listener carries handler responses over HTTP](../project.catalog.json#L291) | Run the Node listener without another homepage process and compare a request through it with the equivalent direct handler request for status, content type, and body. [http.mjs](../src/http.mjs) |
| Public Route Allowlist | [Admitted page routes return HTML documents](../project.catalog.json#L303) | Exercise the homepage, directory, and a known detail URL in the HTTP tests; each returns a successful response with a text/html media type. [zjz-homepage.test.mjs](../tests/zjz-homepage.test.mjs) |
| Public Route Allowlist | [Unknown paths do not expose pages or files](../project.catalog.json#L315) | Request an unknown project detail, a missing asset, and a repository file outside the admitted route set; none returns site HTML as a fallback or exposes repository file content. [handler.mjs](../src/handler.mjs) |

### UI Asset Identity and Page Policy

Execution · 3 atoms · [`ui-assets-and-page-policy`](../project.catalog.json#L329)

Rendered documents reference retrievable UI assets with content-derived identities and carry the handler's declared security policy.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Content-Hashed UI Assets | [A UI asset reference changes when its bytes change](../project.catalog.json#L335) | Compare the emitted reference across two resolutions of identical fixture bytes, then change those bytes; the reference is stable for identical content and changes for different content. [ui-assets.mjs](../src/ui-assets.mjs) |
| Content-Hashed UI Assets | [Emitted UI references retrieve the matching asset bytes](../project.catalog.json#L347) | Follow representative emitted stylesheet and module references from the rendered pages; each returns the referenced asset with the correct media type rather than an HTML fallback. [ui-assets.mjs](../src/ui-assets.mjs) |
| Page Content Security Policy | [Public HTML carries the configured CSP header](../project.catalog.json#L359) | Inspect homepage, directory, and detail responses for a Content-Security-Policy header whose directives match the handler's declared policy. [handler.mjs](../src/handler.mjs) |

### MP4 and WebP Representation Contract

Execution · 4 atoms · [`media-byte-range-contract`](../project.catalog.json#L373)

Published videos and posters return correct full bodies and exact single-range slices without claiming multipart range support.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| MP4 and WebP Byte Delivery | [Ordinary GET returns the complete video or poster](../project.catalog.json#L379) | Request a published MP4 and WebP without a Range header; both return 200 and complete asset bytes, with video/mp4 and image/webp respectively. [static-asset.mjs](../src/static-asset.mjs) |
| MP4 and WebP Byte Delivery | [A satisfiable single range returns the requested inclusive slice](../project.catalog.json#L391) | Request bytes=1-3 from a published MP4 and a WebP larger than four bytes; each returns 206, Content-Range identifying bytes 1-3 and the full length, and exactly the corresponding three bytes. [static-asset.mjs](../src/static-asset.mjs) |
| MP4 and WebP Byte Delivery | [A range starting beyond the last byte is unsatisfiable](../project.catalog.json#L403) | Request a range starting at the asset's full byte length N; the response is 416 and identifies the unsatisfied range as bytes */N. [static-asset.mjs](../src/static-asset.mjs) |
| MP4 and WebP Byte Delivery | [A multi-range request does not receive a multipart representation](../project.catalog.json#L415) | Send a Range header containing two disjoint intervals to an admitted media URL and verify that the response is not multipart/byteranges. [static-asset.mjs](../src/static-asset.mjs) |

### zjz.one Standalone Service Cutover

Delivery · 2 atoms · [`zjz-one-standalone-cutover`](../project.catalog.json#L429)

The public HTTPS origin is backed by the standalone service and preserves both reader routes and the asset handoff.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Standalone Node HTTP Service | [zjz.one serves the standalone ZJZ Homepage service](../project.catalog.json#L435) | Verify that the serving configuration for zjz.one targets the standalone Node service, then load the homepage, directory, and a declared detail page through the public HTTPS origin. [PROJECT.md](../PROJECT.md) |
| ZJZ Homepage Server | [Public pages can retrieve their published assets](../project.catalog.json#L447) | From the public origin, follow an emitted UI asset reference and the circle favicon link, and verify that a valid single-range request for a published demo returns 206 with the requested bytes. [zjz-homepage.md](operations/zjz-homepage.md) |
