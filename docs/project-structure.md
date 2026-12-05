---
name: Project Structure
revision: 2.1.0
revised_at: 2026-12-05
status: authoritative
source_revision: 01e4af599ae957e22560b81c865af409026684e0
analysis_model: gpt-6.2-sol
reasoning_effort: xhigh
---

# Junze Homepage — Project structure

Serve the ZJZ editorial homepage, projects directory, and project detail pages at zjz.one through the standalone Junze Homepage service.

## Boundaries

- The web module owns the reader experience and repository-backed project and preview definitions. The server module owns public routes, HTTP policy, and delivery of site assets and media. There is no domain database.
- The site presents embedded and recorded project demos; it does not own the external project applications or their runtimes. The iOS and watchOS Icon Composer bundles are design assets, not native applications.
- The public HTTP surface is limited to the homepage, directory, declared project details, favicon routes, and admitted /project-homepage/ assets. MP4 and WebP delivery supports single byte ranges, not multipart ranges.
- GitHub is the source authority. The sole NAS backup and S3 repository resource are declarations; provisioning remains with their existing owners, and workspace selection remains with the execution owner.

## Modules and components

Each module owns a product outcome or system invariant. A component owns a testable responsibility within its module. An atom records one acceptance condition. Gates organize those conditions by delivery stage.

### Junze Homepage Web

Owns the editorial homepage, including the About, Projects, Story, and Index sections and the documented Projects palette. Coordinates the shared document with navigation, scroll-driven scenes, and project previews. Readers lose the homepage's editorial structure and visual hierarchy. [Source](../src/public/project-homepage).

#### Top Bar

Owns reader navigation and the glass treatment of the bar, including backdrop sampling and lens refraction. Coordinates bar updates with backdrop drawing and lens displacement. Readers lose working navigation or the intended glass treatment. [Source](../src/public/project-homepage/top-bar.mjs).

#### Vision & Story Scroll Choreography

Owns the Vision & Story scene state and its connection to homepage scrolling and scene jumps. Keeps scroll progress, scene rendering, and explicit jumps in sync. Displayed scenes no longer follow the reader's position in the story. [Source](../src/public/project-homepage/app.mjs).

#### Platform Icons and Browser Identity

Owns the Square iOS and Circle watchOS design assets and the public documents' references to the published circle favicon. Maintains distinct platform artwork and optical settings while keeping favicon references consistent across page types. Platform artwork can drift or browsers can show the wrong site icon. [Source](operations/zjz-homepage.md).

### Project Showcase

Owns repository-defined project and preview records, project discovery and detail pages, and demo presentation without owning external project runtimes. A database-free catalog drives directory links, direct detail pages, and preview selection across reader surfaces. Readers cannot reliably find projects, open their details, or view their demos. [Source](../src/project-pages.mjs).

#### Project Pages

Owns the interactive projects directory and its handoff to project-specific detail documents at their declared URLs. Coordinates directory interaction with shared row and detail rendering so linked and direct visits agree. Directory links or direct bookmarks can stop reaching the intended project. [Source](../src/project-pages.mjs).

#### Project Demo Viewer

Presents configured embeds and matching video and poster pairs, preserves the documented showcase formats, and follows the active homepage project. Coordinates embed or video loading and player placement with changes in project selection. Readers can see a blank, mismatched, or distorted demo. [Source](../src/public/project-homepage/project-viewer.mjs).

### Junze Homepage Server

Owns standalone Node HTTP delivery for zjz.one and records GitHub source authority and resource ownership without taking over NAS or S3 provisioning. Carries handler responses over Node HTTP and coordinates route admission, asset identity, and media delivery. Public pages and assets become unreachable or are served outside their HTTP contract. [Source](../src).

#### Public Route Allowlist

Admits only the declared pages, both circle favicon routes, and approved assets, and attaches the configured Content Security Policy to public HTML. Dispatches allowed paths by response type, rejects paths outside the public surface, and applies policy to HTML responses. Valid pages can become unreachable, unintended files can become public, or HTML can lose its browser policy. [Source](../src/handler.mjs).

#### Content-Hashed UI Assets

Derives browser-facing UI asset references from content and resolves emitted references to the matching bytes. Keeps hash generation, emitted URLs, and static byte lookup in agreement. Browsers can load stale styles or scripts, or fail to load them at all. [Source](../src/ui-assets.mjs).

#### MP4 and WebP Byte Delivery

Serves complete MP4 and WebP responses and satisfiable single byte ranges, handles unsatisfiable ranges, and does not emit multipart ranges. Validates requested ranges against asset length and keeps response headers consistent with the inclusive byte slice. Video seeking or retrieval of published videos and posters can fail. [Source](../src/static-asset.mjs).

## Gates and atomic acceptance conditions

### Repository Authority and Data Boundary

Solution · 3 atoms · [`resource-and-data-boundary`](../project.catalog.json#L5)

The project declarations identify source and backup ownership without assigning provisioning to the site or introducing a domain database.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Junze Homepage Server | [The source and delivery ownership documentation states the role of each repository resource](../project.catalog.json#L11) | Inspect the declarations for GitHub source authority, one NAS backup, and the S3 repository resource; verify that provisioning remains with the existing resource owners. [PROJECT.md](../PROJECT.md) |
| Junze Homepage Server | [The source and delivery ownership documentation names the provisioning owner of each repository resource](../project.catalog.json#L23) | Inspect the declarations for GitHub source authority, one NAS backup, and the S3 repository resource; verify that provisioning remains with the existing resource owners. [PROJECT.md](../PROJECT.md) |
| Project Showcase | [Project content has no domain database dependency](../project.catalog.json#L35) | Verify that the blueprint marks the domain database as not required and that the preview definitions are supplied by repository records rather than a database. [project.blueprint.json](../project.blueprint.json) |

### Editorial Homepage and Scroll Review

Review · 5 atoms · [`editorial-homepage-review`](../project.catalog.json#L49)

The homepage presents its reader sections and Top Bar, preserves the Projects visual treatment, and displays the authored glass and scroll behavior.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Junze Homepage Web | [The homepage presents About, Projects, Story, and Index](../project.catalog.json#L55) | Traverse the rendered homepage and locate reader-visible content for About, Projects, Story, and Index. [index.html](../src/public/project-homepage/index.html) |
| Junze Homepage Web | [The Projects presentation uses the documented palette](../project.catalog.json#L67) | Inspect the rendered Projects treatment for #F0F1F4 and confirm that #091423 is used for the documented ink. [zjz-homepage.md](operations/zjz-homepage.md) |
| Top Bar | [The Top Bar exposes reader navigation controls that reach their corresponding destinations when activated](../project.catalog.json#L79) | Confirm the Top Bar renders and that each navigation control it exposes reaches its declared page or in-page target. [top-bar.mjs](../src/public/project-homepage/top-bar.mjs) |
| Top Bar | [The glass surface refracts its backdrop](../project.catalog.json#L91) | Compare the glass treatment over two visibly different portions of the backdrop; the refracted content changes with the backdrop and stays within the authored glass surface. [refract.mjs](../src/public/project-homepage/glasswork/refract.mjs) |
| Vision & Story Scroll Choreography | [Vision & Story scene changes follow scroll progress](../project.catalog.json#L103) | Observe the rendered scenes at the start, inside, and end of their authored scroll ranges; verify that the visible states follow the corresponding scroll positions. [app.mjs](../src/public/project-homepage/app.mjs) |

### Project Directory and Detail Review

Review · 2 atoms · [`project-discovery-review`](../project.catalog.json#L117)

A reader can choose a project from the directory and reach a detail page that identifies the same project, including by direct URL.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Project Pages | [Directory entries link to their corresponding details](../project.catalog.json#L123) | Follow each rendered project entry and compare the destination project identity with the entry label. [directory.mjs](../src/public/project-homepage/directory.mjs) |
| Project Pages | [Opening a declared project detail URL directly loads its corresponding detail document without first visiting the homepage](../project.catalog.json#L135) | Open a declared project detail URL in a fresh browser context and verify that its heading and detail content identify the requested project rather than the homepage or directory. [project-pages.mjs](../src/project-pages.mjs) |

### Project Preview Contract and Presentation

Review · 11 atoms · [`project-preview-review`](../project.catalog.json#L149)

The viewer presents the configured embed or video, preserves the documented showcase presentation, and changes demos with the active homepage project.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Project Showcase | [Logos declares an embedded preview](../project.catalog.json#L155) | Inspect the Logos project record for a configured previewEmbed target. [project-pages.mjs](../src/project-pages.mjs) |
| Project Showcase | [Student Archives declares matching video and poster assets](../project.catalog.json#L167) | Verify that the previewVideo records reference the documented project-student-archives and project-nodus MP4s and their same-name WebP posters under /project-homepage/. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Showcase | [Nodus declares matching video and poster assets](../project.catalog.json#L179) | Verify that the previewVideo records reference the documented project-student-archives and project-nodus MP4s and their same-name WebP posters under /project-homepage/. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The Logos viewer uses the configured embed target](../project.catalog.json#L191) | Open the Logos preview and verify that the rendered embed requests its previewEmbed target rather than a local MP4 and is not blocked by the page's CSP. [project-viewer.mjs](../src/public/project-homepage/project-viewer.mjs) |
| Project Demo Viewer | [Each recorded preview shows the poster declared for that preview](../project.catalog.json#L203) | Observe a video preview before playback and after playback starts; the resting image is the declared WebP poster and the playing media is the paired MP4. [media-loader.mjs](../src/public/project-homepage/media-loader.mjs) |
| Project Demo Viewer | [Each recorded preview shows the video declared for that preview](../project.catalog.json#L215) | Observe a video preview before playback and after playback starts; the resting image is the declared WebP poster and the playing media is the paired MP4. [media-loader.mjs](../src/public/project-homepage/media-loader.mjs) |
| Project Demo Viewer | [The Student Archives recorded showcase retains its 16:9 format](../project.catalog.json#L227) | Inspect the Student Archives, Nodus, and iOS OTA videos and verify that their displayed video frames are 16:9. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The Nodus recorded showcase retains its 16:9 format](../project.catalog.json#L239) | Inspect the Student Archives, Nodus, and iOS OTA videos and verify that their displayed video frames are 16:9. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The Student Archives recorded showcase shows its documented demo subject](../project.catalog.json#L251) | Verify that the Student Archives clip shows both Black Hole and Saved Paper Files, and that the Nodus clip shows the four-device iPhone 18 Pro Max showcase. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The Nodus recorded showcase shows its documented demo subject](../project.catalog.json#L263) | Verify that the Student Archives clip shows both Black Hole and Saved Paper Files, and that the Nodus clip shows the four-device iPhone 18 Pro Max showcase. [zjz-homepage.md](operations/zjz-homepage.md) |
| Project Demo Viewer | [The visible demo tracks the active homepage project](../project.catalog.json#L275) | Move between two authored Projects states and verify at each settled state that the visible demo belongs to the displayed project, not the preceding one. [project-viewer.mjs](../src/public/project-homepage/project-viewer.mjs) |

### Platform Icon and Browser Identity Review

Review · 7 atoms · [`platform-and-browser-identity`](../project.catalog.json#L289)

The native icon bundles preserve their distinct saved designs, and all public page types use the published circle favicon.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Platform Icons and Browser Identity | [The Square iOS icon matches its saved design contract](../project.catalog.json#L295) | Inspect the Square bundle for the white Junze wordmark on #000000 at 0.8866518 wordmark sizing, with inside specular lighting, refraction depth 0.64, and strength −0.14. [icon.json](../design/zjz-homepage.icon/icon.json) |
| Platform Icons and Browser Identity | [The Circle watchOS icon retains its own artwork](../project.catalog.json#L307) | Inspect the Circle bundle for the white Junze wordmark on #000000 and its own saved optics; verify the 0.8866518 foreground target at the saved group scale of 1.066594. [icon.json](../design/zjz-homepage-circle.icon/icon.json) |
| Platform Icons and Browser Identity | [The Circle watchOS icon retains its own optical settings](../project.catalog.json#L319) | Inspect the Circle bundle for the white Junze wordmark on #000000 and its own saved optics; verify the 0.8866518 foreground target at the saved group scale of 1.066594. [icon.json](../design/zjz-homepage-circle.icon/icon.json) |
| Platform Icons and Browser Identity | [The homepage document links the circle favicon](../project.catalog.json#L331) | Inspect the rendered icon link on the homepage, directory, and a project detail page; each must resolve to the published circle SVG. [zjz-homepage.md](operations/zjz-homepage.md) |
| Platform Icons and Browser Identity | [The projects directory document links the circle favicon](../project.catalog.json#L343) | Inspect the rendered icon link on the homepage, directory, and a project detail page; each must resolve to the published circle SVG. [zjz-homepage.md](operations/zjz-homepage.md) |
| Platform Icons and Browser Identity | [Each project detail document links the circle favicon](../project.catalog.json#L355) | Inspect the rendered icon link on the homepage, directory, and a project detail page; each must resolve to the published circle SVG. [zjz-homepage.md](operations/zjz-homepage.md) |
| Public Route Allowlist | [Both admitted favicon routes return the circle SVG](../project.catalog.json#L367) | Request /favicon.svg and /project-homepage/favicon.svg; both return the published ZJZ circle artwork as image/svg+xml. [zjz-homepage.md](operations/zjz-homepage.md) |

### Standalone HTTP and Public Route Contract

Execution · 3 atoms · [`standalone-http-routing`](../project.catalog.json#L381)

The Node service delivers the handler's responses, serves admitted documents as HTML, and keeps unlisted paths outside the public surface.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Junze Homepage Server | [The standalone listener carries handler responses over HTTP](../project.catalog.json#L387) | Run the Node listener without another homepage process and compare a request through it with the equivalent direct handler request for status, content type, and body. [http.mjs](../src/http.mjs) |
| Public Route Allowlist | [Admitted page routes return HTML documents](../project.catalog.json#L399) | Exercise the homepage, directory, and a known detail URL in the HTTP tests; each returns a successful response with a text/html media type. [zjz-homepage.test.mjs](../tests/zjz-homepage.test.mjs) |
| Public Route Allowlist | [Unknown paths do not expose pages or files](../project.catalog.json#L411) | Request an unknown project detail, a missing asset, and a repository file outside the admitted route set; none returns site HTML as a fallback or exposes repository file content. [handler.mjs](../src/handler.mjs) |

### UI Asset Identity and Page Policy

Execution · 3 atoms · [`ui-assets-and-page-policy`](../project.catalog.json#L425)

Rendered documents reference retrievable UI assets with content-derived identities and carry the handler's declared security policy.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Content-Hashed UI Assets | [A UI asset reference changes when its bytes change](../project.catalog.json#L431) | Compare the emitted reference across two resolutions of identical fixture bytes, then change those bytes; the reference is stable for identical content and changes for different content. [ui-assets.mjs](../src/ui-assets.mjs) |
| Content-Hashed UI Assets | [Emitted UI references retrieve the matching asset bytes](../project.catalog.json#L443) | Follow representative emitted stylesheet and module references from the rendered pages; each returns the referenced asset with the correct media type rather than an HTML fallback. [ui-assets.mjs](../src/ui-assets.mjs) |
| Public Route Allowlist | [Public HTML carries the configured CSP header](../project.catalog.json#L455) | Inspect homepage, directory, and detail responses for a Content-Security-Policy header whose directives match the handler's declared policy. [handler.mjs](../src/handler.mjs) |

### MP4 and WebP Representation Contract

Execution · 4 atoms · [`media-byte-range-contract`](../project.catalog.json#L469)

Published videos and posters return correct full bodies and exact single-range slices without claiming multipart range support.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| MP4 and WebP Byte Delivery | [Ordinary GET returns the complete video or poster](../project.catalog.json#L475) | Request a published MP4 and WebP without a Range header; both return 200 and complete asset bytes, with video/mp4 and image/webp respectively. [static-asset.mjs](../src/static-asset.mjs) |
| MP4 and WebP Byte Delivery | [A satisfiable single range returns the requested inclusive slice](../project.catalog.json#L487) | Request bytes=1-3 from a published MP4 and a WebP larger than four bytes; each returns 206, Content-Range identifying bytes 1-3 and the full length, and exactly the corresponding three bytes. [static-asset.mjs](../src/static-asset.mjs) |
| MP4 and WebP Byte Delivery | [A media request for a byte range starting beyond the last byte receives a Range Not Satisfiable response](../project.catalog.json#L499) | Request a range starting at the asset's full byte length N; the response is 416 and identifies the unsatisfied range as bytes */N. [static-asset.mjs](../src/static-asset.mjs) |
| MP4 and WebP Byte Delivery | [A multi-range request does not receive a multipart representation](../project.catalog.json#L511) | Send a Range header containing two disjoint intervals to an admitted media URL and verify that the response is not multipart/byteranges. [static-asset.mjs](../src/static-asset.mjs) |

### zjz.one Standalone Service Cutover

Delivery · 2 atoms · [`zjz-one-standalone-cutover`](../project.catalog.json#L525)

The public HTTPS origin is backed by the standalone service and preserves both reader routes and the asset handoff.

| Owner | Atom | Acceptance condition |
| --- | --- | --- |
| Junze Homepage Server | [zjz.one serves the standalone Junze Homepage service](../project.catalog.json#L531) | Verify that the serving configuration for zjz.one targets the standalone Node service, then load the homepage, directory, and a declared detail page through the public HTTPS origin. [PROJECT.md](../PROJECT.md) |
| Junze Homepage Server | [Public pages on zjz.one can load their published assets using the asset URLs those pages reference](../project.catalog.json#L543) | From the public origin, follow an emitted UI asset reference and the circle favicon link, and verify that a valid single-range request for a published demo returns 206 with the requested bytes. [zjz-homepage.md](operations/zjz-homepage.md) |
