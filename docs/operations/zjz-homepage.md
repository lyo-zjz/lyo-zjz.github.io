# Junze Homepage

Document version: 3.61.1

The fresh-checkout procedure in the [README](../../README.md#run-locally) restores the released server assets from the tracked Pages snapshot. Unpublished release assets remain in project object storage.

## Project detail phone demos

Nodus sets the common resting handset size for all project detail pages. Static captures and live portrait recordings share a width limited by 23rem, 82vw and the height available beneath the floating bar, inside the same 1470 × 3000 housing. Auvren’s approval clip and two static screens use this size. Viarc’s private-mesh screens wrap when two full handsets cannot fit, and the iOS OTA caption moves below each handset on narrow screens. The individual iOS OTA, Viarc and SwiftUI iOS studio films use the photographed full-device width for calibration. Their close-ups and Viarc’s landscape rotation retain camera movement. The homepage and directory continue to use their existing multi-device films.

## GitHub Pages mirror

The public repository `lyo-zjz/lyo-zjz.github.io` owns the homepage server, design sources, tests, Pages exporter and published edition. The `main` branch serves `https://lyo-zjz.github.io/` from the verified `site/` tree. The standalone production origin is `https://zjz.one/`. The Publish mirror workflow runs on schedule, on main-branch pushes, or manually. Build Pages mirror produces an artifact on demand.

The Pages exporter consumes `/project-homepage/mirror.json`, a list of the origin's admitted public assets, SHA-256 digests, page routes and redirects. The exporter requests digest-addressed HTML with `?mirror=<sha256>` as an octet stream to avoid intermediary HTML transformations such as email obfuscation. Only the admitted delivery files appear in the manifest. A mirror build checks the fetched bytes against that edition before publishing.

VueLibre Logos is mirrored at `/vuelibre/logos/`, including all published catalogue rows, search, product SVGs and the embedded showcase. Mirror links and iframes stay on the Pages origin. External project and brand destinations remain external. The public repository contains the static delivery tree and its refresh workflow. GitHub Actions checks the public origins hourly and supports manual refresh; a failed build leaves the last deployment available. Publishing the mirror does not require access to the private homepage repository.

## Cartofolio detail and live explorer

The China edition explains how the map brings hotel groups and restaurant guides together. Its architecture follows the evidence for coordinate cross-checks and conversion, hotel media classification and resort tiers. The Systems tab is replaced by Demo with access to the full Hotels, Dining and Culture explorer. The GitHub Pages edition links to the explorer under `/vuelibre/cartofolio/chinois/` on its own origin.

## iOS OTA paired-device workflows

The homepage, Projects directory and detail introduction share the GitHub description of the persistent private-network channel between a Mac and a paired iPhone. It leads with direct agent control through screen observation and gestures, followed by signed installs, native tests and live diagnostics. A caption on a separate line identifies both scenes: remote build installation and an agent using the iPhone’s Calculator app to find the volume of a cone. Opening the demo from either project list also shows this caption directly beneath the enlarged video.

The homepage, Projects directory and enlarged player use one silent 16:9 studio shot. Both silver iPhones open as a centered pair against one continuous backdrop. As the installation camera moves in, the idle Calculator phone glides right. The installation phone then holds its final frame and slides left while the camera follows Calculator through the keys and result. The phones return together to the opening composition for the loop. The original installation contributes all 288 frames at 30 fps, the edited Calculator recording contributes 282, and the final camera return takes 42 frames (20.4 seconds total). The dedicated installation clip and portrait demonstrations have their own framing. Renditions and posters are listed in `ios-ota-remote-control.sha256`. Regenerate from the native calculator MOV with `uv run --script docs/operations/render-ios-ota-demo.py CAPTURE.mov OUTPUT.mp4`. Remote Installation retains the original film. Detail pages omit text-only technical-specification tabs. The iOS OTA Demo shows only demonstrated workflows, with alternating media/text rows, a separate closing statement and the author’s mobile-first, bidirectional distributed-computing insight. Live debugging remains an underlying capability in the architecture. The Remote Control section shows two large portrait recordings in alternating left/right rows, Instagram followed by Calculator. A clip plays when it is in view, and the calculator camera follows its playhead. The viewport-aware player advances on the active clip’s ended event and freezes the inactive phone. The existing Instagram recording keeps its original 22.8-second edit.

The architecture and résumé distinguish the shipped macOS bridge and native device services from the additional signed tools used in the demonstrations. An installed build is verified from the phone. The experimental runner returns screenshots and accepts the next operator-selected gesture in one live session. The recording export uses a system-selected Photos item and an XCTest attachment. The diagram also shows signed installation with identity readback and the different scopes of Instruments samples.

## Master Resume

Both spellings of `/master-resume/` serve one selectable HTML transcription of the published five-page Letter PDF. The PDF defines the order and typography, including the centered three-line identification block, ruled uppercase sections, shaded job/project titles, leading bars, indented bullets, bold runs and underlined project links in Auvren Trip Green under each technology line. On wide screens and in print, native HTML text and CSS decorations use the PDF’s page positions. Smaller screens reflow the same paragraphs at readable sizes. The download link sits outside the document.

The versioned content lives in `docs/operations/master-resume.xml`. Its five Letter pages use OpenAI Sans with distinct sizes for the name, section headings, roles, supporting metadata and body text. Body lines, bullet groups, roles and sections have independent spacing. Bullets use hanging indents aligned to their first word. The Homepage and Download PDF links in the web navigation are black. Contact and project links in the résumé use Auvren’s Trip Green (#00EB5B), including PDF link text and underlines. Mobile reflows the same semantic paragraphs with the corresponding hierarchy.

Résumé dates follow the homepage Story’s year-level chronology. The PIXI role is dated 2022, AVIS spans 2023–2024, weekend IELTS teaching falls in 2023, and STEP and the independent AI infrastructure work begin in 2025. PIXI’s campaign budget is 800K; the source does not specify a currency. Skills distinguish languages, retrieval, infrastructure, application delivery, data and business automation. Engineering Projects is a single ordered list across the remaining pages. It follows the Projects directory, with Manitoba Student Archives already covered under Experience and Cloudflare iOS last. Nodus retains its first three bullets on host continuity, latest-turn-first synchronization and canonical JSON verification with atomic cache cursors. Five further bullets describe the event stream, project decomposition, usage accounting, write-ahead journals and archived sessions with canonical items for replay and analysis. iOS OTA immediately follows Nodus on the homepage, in the directory and in the résumé. Cloudflare iOS closes the projects section and has no portfolio link. Roven is in progress; the memory experiment is archived and Cards’ formal artwork releases are pending.

Run `uv run --script docs/operations/render-master-resume.py` to typeset the source into a downloadable PDF and matching HTML and CSS. Validate margins, five-page pagination, the eleven project destinations and the release digest. Hydrate the release PDF from its public asset URL and verify `docs/operations/master-resume.sha256` when testing a fresh checkout. Both the homepage origin and GitHub mirror serve the same edition.

Canonical display name: Junze Homepage. Technical slug: `zjz-homepage`.

All project detail pages label the link to `/` as `Homepage` in the opening navigation and footer. Each of the 11 detail pages ends its main content with a single “My Insight” heading and project-specific prose. The existing section anchor is `#philosophy`. Personal notes in the Black Hole and Saved Paper Files sections retain their text and formatting without an inline label. On Nodus it follows Systems. On Logos it follows the live catalog link.

On project details the breadcrumb and footer link to the Projects directory.
The shared floating bar links to Overview, Architecture, Systems and Insight.
The homepage’s Projects tab scrolls to its local section. Logos has its own
section links and a Live catalog link. The public project name on the homepage,
in the directory and on the detail page is Manitoba Student Archives.

Phone screenshots and portrait iOS recordings on project details use the same
silver iPhone 18 Pro Max housing as the Projects directory. Share one
transparent bezel, aligned to the full 1320 × 2868 screen aperture. The
bezel leaves the Dynamic Island area clear. Existing studio compositions
already include their hardware. Desktop captures, artwork, and diagrams retain
their native presentation. The bezel and aperture mask are derived from the Silver portrait PNG
in Apple’s iPhone 18 Product Bezels package. Keep the screen media at native
resolution and deliver the bezel as a shared, cached overlay.

All project flowcharts embed subsets of the site's OpenAI Sans fonts. SVG images
load independently of page fonts. Keep labels at natural width and size their
connector masks to the type. This applies to the 15 detail diagrams, the
separate RAG directory preview, and the charts in the four standalone Archify
documents. After regenerating diagrams, run
`uv run docs/operations/style-project-diagrams.py` before checking geometry.

## Reading project flowcharts

Project detail flowcharts use the homepage Story timeline interaction. Each
SVG retains its aspect ratio. Below a 50rem viewport width, the reading width
decreases continuously from 90rem to a minimum of 79rem. A 390px phone renders
a typical 1440px-wide diagram at 1276px. Touch devices in landscape use their
short edge for the same adjustment. Height-limited drawings, including the Logos
workflow below its heading, give up at most 9% of the viewport height. A drawing with
horizontal overflow pins below the navigation for exactly its overflow width.
Vertical page scroll traverses the drawing in either direction, then continues
into the adjacent content. Fitting diagrams add no travel. Horizontal touch,
trackpad, mouse drag and keyboard arrows can also pan the drawing, with hidden
scrollbars. The Logos heading stays with its workflow. Nodus thread sync uses
one continuous track from its UI walkthrough to the far edge of the diagram.
The small project directory previews retain their original framing.

## Restored RAG Directory Preview & Non-Enlargeable Detail Diagrams/Images (v3.35.0)

- **Separated Agentic Memory System Preview vs. Detail Architecture**:
  - Restores the original 16:9 (`1680 × 945`) monochrome Mermaid SVG from commit `25123b4` as `src/public/project-homepage/project-rag-preview.svg` for the Projects directory preview card (`src/project-pages.mjs`).
  - Leaves `/projects/rag/` detail page's wide horizontal `2480 × 960` architecture diagram (`src/public/project-homepage/project-rag.svg`) completely untouched, pinned to `diagramWidth: 2480, diagramHeight: 960` in `src/wave-two-content.mjs`.
- **Disabled Click-to-Enlarge / Lightbox on All Detail-Page Diagrams, Flowcharts, and Images**:
  - Because full-width diagrams, flowcharts, and captures are already rendered at full reading scale on every detail page, removes all `<button data-lightbox-src>` / `#logos-workflow-zoom` zoom triggers, `cursor: zoom-in` affordances, `<dialog>` lightbox elements, and modal JS across Nodus, Auvren, Logos, Manitoba Student Archives, Viarc, iOS OTA, Cartofolio, SwiftUI iOS, Cards, Agentic Memory System, and generic detail templates. Horizontal panning/scrolling on wide diagrams (e.g., the shared `data-diagram-pan` scrollports) remains intact.

## Golden Dusk Closing Painting, Slogan-Scale Index Links & JUNZE Split-Stencil (v3.34.0)

- **Closing Oil Painting (`src/public/project-homepage/golden-dusk.webp`, `3840 × 2160`)**:
  - Replaces the flat `--letude-gray` background on `#index` (`.index-panel`) with the Golden Dusk (`01 · Periwinkle & Apricot`) oil painting companion to top hero `soft-horizon.webp`, creating a dawn-to-dusk narrative frame across `zjz.one` with subtly deepened upper-mid dusk sky contrast for beige typography legibility.
  - Registered in `src/handler.mjs` and `bar-backdrop.mjs` so the Liquid Glass top bar samples and refracts the closing canvas seamlessly.
- **Slogan-Scale Beige Index Links**:
  - `#index` keeps the 4 clean destination links (no extra closing statement) rendered in `--letude-beige` (`#f6e9d9`) at the same display scale and tight 4-line cadence as the top `.opening-title` slogan, clamped to the viewport text measure so the longest link never wraps or overflows, using clean horizontal slide on hover/focus with no background fill block.
- **`JUNZE` Split-Stencil Signature (Matching Top `ABOUT`)**:
  - Replaces full-name `JUNZE ZHOU` (and removes the external Webflow CDN `Bandit Condensed` / `signature-font.css` dependency, tightening homepage CSP `font-src` to `'self'`) with 5-letter **`JUNZE`** in bundled `OpenAI Sans 700` using the same SVG half-solid / half-knockout split-stencil architecture as top `ABOUT`: upper strokes in solid `--letude-beige` over the dusk hills, lower strokes knocked out of a closing `--letude-beige` paper edge revealing the painting beneath, with scroll-driven golden-ratio seam motion.

## Manitoba Student Archives Systems gallery

On desktop, Black Hole pairs its decoding notes (25%) with the one-shot CSV
demo (75%). Microfiche reverses that layout. Its only image is the unpopulated
Overlap tab in the complete native Windows window. Leave its source, results
and progress empty. The image is an interface reference.

Saved Paper Files shows three native Windows window captures: Templates,
Study and Classify. Capture the visible DWM window bounds, including the title
bar, window controls and application navigation, like the Windows video.
Leave the Templates library at its normal scroll origin with two full rows,
part of the next row, and more populated rows below. Study pairs learned
templates with script-discovered candidates. Classify uses actual receipts.
Keep every window edge visible in the gallery and full-size viewer. The
looping recording follows the stills. Immediately after the recording a
diagram traces the original Windows Classify implementation. The page fingerprint
starts with “One PDF page” and the caption “Standardize page size”. The
expanded explanation describes scaling to a common canvas while preserving
page proportions. Its three
expandable notes explain the 4,230-dimensional fingerprint, nearest-example
ranking, relative margins (1.15 and 1.30), routing and CSV receipts, and
discovery (distance from library ≥ 0.06, distance to another group member
≤ 0.06, five similar pages before human Study). The diagram is regenerated by
the Wave 1 diagram script alongside the other Manitoba Student Archives figures.
The Saved Paper Files personal insight
explains the proposed local OCR route (cost, in-house handling and broad
grouping) and the rule-based implementation that shipped. The original
Windows classifier renders each page at a standard size, extracts ink/edge features
and compares normalized sample vectors by cosine distance. More learned
samples increase the resident feature set. Nearly identical layouts can leave
too little separation between the top two matches. The closing My Insight section follows the author’s first-person account of
leadership decisions, the work assigned, and the room for improvement. It
describes finding effective workflows in production, writing targeted fixes
for specific cases, and balancing cost, speed, and quality.
Use isolated demonstration data for Saved Paper Files. The split layouts
stack on narrow screens. The homepage and directory retain the combined reel.

## Unboxed Full-Bleed Systems, Concise Section Headers & Nodus Architecture Updates (v3.28.0)

- **Nodus System Architecture (`project-nodus-arch.svg`, `nodus-architecture.archify.json`, `nodus/system-architecture.html`)**:
  - `iOS OTA` sublabel updated to `Remote Install · Test · Control`.
  - `Event Stream` sublabel updated to `Action Normalization · Live Feed`.
  - `Project Tracker` sublabel updated to `GitHub Repo Decompose · Audit`.
- **Nodus Per-Turn Block Sync Mermaid (`project-nodus-thread-sync.svg`)**:
  - Redesigned as a spacious, left-to-right horizontal pure Notion monochrome SVG (`2280 × 760`, `#ffffff` canvas, `#eeeeee / #999999` `rx="0"` vertically centered nodes, `#fcfcfc / #888888` stage frames with bare top-centered titles, white-backed edge labels, and `dur="18s"` flow pulse) matching `docs/operations/nodus-thread-sync.mmd`.
  - Part 01 (`#part-sync`) removes the `.nodus-stage-controls` toggle capsule and transitions purely via natural scroll-driven horizontal glide from the containerless Slide 1 (`ui-thread.webp` + 5 concise bullets) directly into the full-bleed enlarged Slide 2 Mermaid diagram.
- **Full-Bleed Unboxed `#systems` Demos Across All Project Detail Pages**:
  - Nodus (`#part-sync`, `#part-ui`, `#part-events-project`, `#app-architecture`), Auvren (`#part-ui`), and all Wave 1 / Wave 2 editorial detail pages (`.wave-one-demo`) remove outer demo card containers, borders, and rounded boxes so static screenshots, recorded videos, and diagrams span full viewport width (`100vw`) cleanly, consistent with `#architecture`.
- **Concise Section Headings**:
  - Remove redundant explanatory `.section-desc` paragraphs beneath section headings across Nodus, Auvren, Logos, and editorial project detail pages—keeping the eyebrow + display title directly paired with visual demos, diagrams, specs, and highlights.

## Wave 2 project details

Cartofolio, SwiftUI iOS, Cards and Agentic Memory System share the editorial
detail renderer and horizontally pannable diagrams with Wave 1. Cartofolio embeds its live map; SwiftUI iOS and Cards reuse their directory video renditions. Agentic Memory System
uses the same horizontal, animated SVG in its directory preview and detail
page. The Mermaid file remains the authority for its nodes and edges.
The archive conclusion and historical recall figure come from the project
retrospective. The SwiftUI completion estimate is an author assessment.
Cards distinguishes its QA release contract from delivered artwork.

Evidence for this edition:
- Cartofolio `32af2b0`: CoordinateTransforms.swift, the three category stores,
  MapSearchCameraReducer.swift and docs/data-query-architecture.md.
- Swift UI iOS 27 `8d36630`: Scripts/generate_sdk_catalog.py, the framework
  catalog contract, GalleryCatalog.swift and the native gallery/search views.
- Cards `7d01cfe`: docs/architecture/workflow.md and the component, size class
  and per-face geometry tables in database/postgres/001_cards.sql. Firefly MCP
  `3e39c39` documents optional production authoring. Auvren's CardEditor
  and local repository tests establish the face-ID consumer.
- Agentic Memory System: rag-memory.mmd fixes all five groups, 22 nodes and
  41 edges. The portfolio retrospective records the historical Top-3 result
  and archival decision; an independent benchmark is outside the available evidence.

Cartofolio, SwiftUI iOS and Cards retain their 2120 × 860 canvases and mark
key transfers with white-backed edge captions. Cards separates candidate
production from layer assembly and routes QA rework around the outside.
The memory diagram uses dedicated upper context-return and lower governance
corridors. Browser acceptance checks each orthogonal connector segment against
rendered SVG text bounds, including group titles and edge captions. Run
`node docs/operations/check-diagram-geometry.cjs` with Playwright available.
`PLAYWRIGHT_PACKAGE` and `CHROMIUM_EXECUTABLE` may select the local installation.

Each of the three video pages uses the 512 × 512 iOS Default icon exported
from its project's Icon Composer document. The Cartofolio and SwiftUI iOS
diagrams embed smaller renditions of those same source exports.

## Wave 1 project details

Manitoba Student Archives, Viarc and iOS OTA use a shared editorial detail template
with the same Liquid Glass navigation, OpenAI Sans, Lenis and video loader as
the Auvren detail page. The homepage and directory use their existing media
and rendering paths. The architecture stage is full viewport width, scrolls
horizontally with page scroll on narrow screens. Its script-free
black-and-white SVGs show repository-backed workflows. The Manitoba Student Archives
copy distinguishes native file processing from external automation, and the
Viarc location copy identifies the transport used by the current app.
Viarc uses the official iOS Default Icon Composer export at 512 × 512.
Wave 1 owns its editorial stylesheet and browser entry point, preloads medium
and semibold OpenAI Sans, and registers its surfaces with the glass sampler.
Manitoba Student Archives opens with Background and three dated accounts in the order
Black Hole (1989–1994), Microfiche (1955–1969), Saved Paper Files (1969–1989).
The introductory paragraph and dated accounts share the Motivation body type and
color; the format names use the same semibold ink as emphasized Motivation text.
The other Wave 1 pages open with three motivations and a thesis. Both have diagram notes, numbered systems and a closing philosophy paragraph. iOS OTA uses a Demo anchor with the installation recording and two alternating remote-control demonstrations. Demo playback uses the viewport-aware media loader and a rounded frame.
Regenerate the Wave 1 diagrams with
`node docs/operations/render-wave-one-diagrams.mjs`. Each has independently
routed edges. Manitoba Student Archives presents three separate full-width figures: Black
Hole, Microfiche, and Saved Paper Files. Each opens in the shared dialog.
Only the paper-flow heading has a short note explaining why pages are split. The Viarc map branches from a single app into three
subsystems. The 2120 × 940 OTA map shares one daemon and one iPhone across installation, gesture feedback, recording export and diagnostics.

Viarc’s Motivation introduces its four iPhone features: Tailnet, VPS proxy,
remote control and location. Its three first-person bullets cover switching
between separate apps, using screen control to recover a distributed task
manually, and wanting a free, self-hosted remote client designed for a phone.
The motivation note distinguishes Headscale coordination for enrolled remote devices
from the official Tailscale network in the Tailnet tab. The remote-control branch
of the diagram describes the streaming host, encrypted media and input without
naming its streaming components. Systems has two sections: Private Mesh shows
one static figure with IMG_1442.PNG (mesh) on the left, IMG_1583.PNG (device
details) on the right and one caption. Remote Control shows only the moving
phone with full-screen and single-window control. Location stays in the architecture diagram.
My Insight connects the four use cases, explains screen control as a backup
for Nodus, and describes Viarc as the network foundation for the other projects.

Source references for editorial review:

- The original Microfiche processor samples even-numbered pages per PDF, measures
  body width, rejects width outliers and averages the lower 85% for its baseline.
  The default overlap multiplier is 1.03. Standard crop uses a 2.242 width/height
  ratio; dark-edge checks inform trimming. Playboard supports visual inspection.
- Saved Paper Files' original page splitter (src/main.js) prepares single-page
  inputs. The Electron classifier queues distant rejected pages during processing.
  At five similar pages the renderer promotes a group to a Study candidate.
  The operator decides whether to study. Return Low Confidence moves that
  folder back to Source. The unknown folder is separate.
- School Records: `Sources/BlackHoleCore/{Parser,Models,Workflow}.swift`,
  `Sources/RecordsCore/{PDFOperations,PaperLibrary}.swift`, and
  `Sources/ClassifierCore/ClassifierCore.swift`. Batch CSV integration validates
  row width. Native record reconciliation occurs inside each parsed input.
  The project author supplies the historical periods, the discovery of more than
  300 paper layouts, and the proposed local OCR alternative. For the two scanned
  collections, Power Automate orchestrated Document Intelligence extraction and
  delivery to the Power Platform portal. Black Hole decoded DAT records directly.
- Viarc: `docs/architecture.md`, `docs/location.md` and
  `app/Sources/RemoteControl/RemoteController.swift`. The demo's single-window
  path is documented at revision `9df8b33` in `docs/remote-control.md` and
  `mac/phone-workspace`. The current location controller uses the paired bridge.
- Lyo Nodus iOS OTA: `internal/linkcore/{app,session,xctest,screenshot,sample}.go`
  and `docs/remote-capture.md`. Remote interaction is scoped to signed XCTest
  runs. Instruments metrics and screenshots are separate developer services.

Wave 1 is subject to local browser acceptance before any remote publication.

## Source and delivery ownership

Maintain Junze Homepage in its public user-site repository
(`https://github.com/lyo-zjz/lyo-zjz.github.io.git`, NAS backup
`win-desktop-codex:N:/Git/lyo-zjz.github.io.git`). Maintain the canonical Apple Icon
Composer project icon pair at `design/zjz-homepage.icon` (Square `iOS`) and
`design/zjz-homepage-circle.icon` (Circle `watchOS`) authored from the geometric
white `zjz` monogram on `#000000` with Logos Standard 5.174 `1-3` lettermark
sizing. Use the approved Icon Composer settings from commit `01e4af59` for each
surface, including the Square group scale of 1.002674 and the Circle group
scale of 1.066594. Fit new lettering within each layer’s source SVG and verify
the `0.7861514` foreground target with native Icon Composer mattes. The two project icons and the circular web favicon share the lowercase `zjz` outlines shaped from [Allo v1.2.3](https://github.com/joshpuckett/allo/tree/v1.2.3), with roundness `ROND=100`, weight `wght=700`, and optical size `opsz=12.5`. At 1024 px the native Square measures 0.786139, the native Circle 0.786118, and the web favicon 0.785985. Each fits the 0.7861514 target within ±0.002. The favicon contains its vector outlines and renders independently of installed fonts. The homepage footer retains the JUNZE split stencil. The
monogram uses `Assets/zjz.svg` and a layer-color shadow at 100% opacity on both
surfaces.
The Square uses inside specular lighting with refraction depth 0.64 and
strength −0.14. Each bundle carries its own saved optical settings. Edit the shared document, styles,
glasswork optics, fonts, media, and scroll modules in
`src/public/project-homepage/`; admit the homepage, directory, project-detail,
favicon, and `/project-homepage/` asset routes in `src/handler.mjs` and
`src/server.mjs`. Serve the published ZJZ circle favicon at
`/project-homepage/favicon.svg` (and on `zjz.one/favicon.svg`) and link it from
the homepage, projects directory, and project detail pages. Project demos
defined in `src/project-pages.mjs` (`previewEmbed` such as Logos, and
`previewVideo` such as Manitoba Student Archives’s 16:9 combined Black Hole + Saved Paper Files
workflow showcase `/project-homepage/project-student-archives.mp4` with poster
`/project-homepage/project-student-archives.webp`, Nodus's 16:9 4-device iPhone 18 Pro Max showcase
`/project-homepage/project-nodus.mp4` with poster
`/project-homepage/project-nodus.webp`, iOS OTA's two-phone installation and Calculator studio loop
`/project-homepage/ios-ota/paired-control.mp4` with
poster `/project-homepage/ios-ota/paired-control.webp`, and Cartofolio's 16:9 zero-latency
desktop Shanghai atlas showcase `/project-homepage/project-cartofolio.mp4` with
poster `/project-homepage/project-cartofolio.webp`) render from one shared helper
across the homepage `#projects` section, the `/projects/` directory, and each
project's `/projects/{slug}/` detail page so demos stay synchronized
except on the Manitoba Student Archives detail page, which has two workflow-specific recordings.
Beside the Black Hole video, three bullets pair historical input problems with
their decoding rules: birth-date order, spacing and zeros, and four-digit course
codes with manual review. The bold first-person note explains the requested Word
transcripts, the additional per-school CSVs and their later use by the Power
Platform team without reprocessing.
That section uses a separate 17-second, 510-frame Black Hole master with its
own compact H.264, HD H.264, and HD AV1 files (`project-black-hole*.mp4`).
It shares the opening poster with the combined reel and plays once, holding
the final Template 3 CSV frame even when the reader leaves and revisits the
section. The 332-frame Saved Paper Files recording loops separately after the three Windows captures. The homepage and directory keep the combined reel.
iOS OTA, Nodus, Viarc, and SwiftUI iOS use the 1920×1080 compositions with Apple’s photographic
iPhone 18 Pro Max Silver bezel (1470×3000, 1320×2868 screen aperture) with the Dynamic Island
removed (and any baked recording/status-bar pill cleanly cleared) for an unobstructed full-bleed
screen presentation matching Auvren.
The four Nodus phones show, from left to right, the project sidebar, the
redesigned live Event Hub stream (Liquid Glass `Event | Project` header,
floating `Device | Hub | Files | Usage` tab bar, real project icons for
`Auvren`, `Nodus`, and `Viarc`, 100% English three-tier `user` / `agent` /
`subagent` role hierarchy in Apple system blue/green/orange with model and device footers, live event arrivals,
and long-press complete-thread focus lifting all three tiers of `Auvren -
Passkey Vault`), device telemetry, and the agent conversation with model and
reasoning controls. The fourth phone plays the November 25 recording
(`ScreenRecording_11-25-2026 14-34-15_1.mov`) for its full 11.5 seconds, while
the second phone plays the 10.35-second redesigned Event UI recording (with
Simulator's top Dynamic Island pill erased) and holds its clean settled frame
until the 11.5-second loop restarts.
The poster and all three video versions share the updated composition.

Auvren plays the approved 16.53-second Agent Access demo on its detail page,
the Projects directory, and the homepage. The center phone follows the Google
access request from the notification through confirmation and Face ID, then
returns to the opening frame. The password list and Chexy flank it. The shared
player loops this silent recording while visible and shows the poster for
reduced motion. The poster and three MP4 renditions are published together.

Viarc plays an 18.2-second two-device iPhone 18 Pro Max Silver studio demo
(`/project-homepage/project-viarc.mp4`, `-1080p.mp4`, `-1080p-av1.mp4`, and
poster `/project-homepage/project-viarc.webp`) on the homepage, Projects
directory. The Viarc detail page separates the static pair from the remote-control recording. In the directory composition the left phone presents LyoNet’s
sovereign Tailscale mesh with all five devices online, while the right hero
phone demonstrates the Remote device list (all four computers active in black
ink), tapping MacBook Air, full-screen remote control (with a brief ~0.5 s
connecting transition, smooth studio camera push into an enlarged upright
widescreen landscape view, and clean disconnect), followed by clearly tapping
the Safari window card in the Windows grid, a brief ~0.45 s connecting
transition, and an enlarged close-up of per-window vertical remote control
before returning smoothly to the opening two-phone frame.

For a fresh checkout, restore the Auvren, Nodus, Viarc and Manitoba Student Archives media before running the site or its
integration tests. From the repository root, use the published assets and the
release digests in Git:

```sh
(
  set -eu
  cd src/public/project-homepage
  mkdir -p student-archives viarc
  for manifest in ../../../docs/operations/auvren-demo.sha256 ../../../docs/operations/black-hole-demo.sha256 ../../../docs/operations/student-archives-systems.sha256 ../../../docs/operations/nodus-recordings.sha256 ../../../docs/operations/viarc-systems.sha256 ../../../docs/operations/framed-demos.sha256; do
    while read -r digest file; do
      version=$(printf '%.12s' "$digest")
      curl -fsSL "https://zjz.one/project-homepage/$file?v=$version" -o "$file"
    done < "$manifest"
    shasum -a 256 -c "$manifest"
  done
)
```


Cartofolio’s
1080p rendition is rendered from full-screen macOS Safari captures of the live Shanghai
Hotels and Dining views (`3420×2148` / `3420×2150` top-aligned `16:9` crop scaled to
`1920×1080`) with a seamless 8.4-second 30 fps progressive cross-dissolve loop.
Roven’s 18.0-second looping 16:9 showcase (`/project-homepage/project-roven.mp4` with
poster `/project-homepage/project-roven.webp`) renders a pure, label-free light vector
world map (Carto Positron No-Labels via MapLibre GL) contrasting smooth sine 3D dashed
flight arcs calibrated to the OpenFlights global commercial route distance distribution
(`Roven/src/data/global-flight-route-stats.json`, scaling peak height smoothly across the
golden-ratio band `[0.618, 1.0]` of the `560 km` long-haul ceiling — `556.6 km` for
Vancouver → Shanghai at `p98.4` and `486.3 km` for Shanghai → Chengdu at `p65.6`, remaining
continuously visible at zoomed-in city/street scale via adaptive endpoint refinement, 4D
near-plane clipping, and 2D viewport clipping with endpoint-anchored dashes) against
4×–8× accelerated, street-level winding GPS trajectories across Shanghai and Chengdu.
SwiftUI iOS plays a 14.5-second single-device iPhone 18 Pro Max Silver studio
demo (`/project-homepage/project-swiftui-ios.mp4`, `-1080p.mp4`,
`-1080p-av1.mp4`, and poster `/project-homepage/project-swiftui-ios.webp`) on
`/projects/` and `/projects/swiftui-ios/`. The camera opens in an upper-left
macro close-up tracking the three-level Liquid Glass SDK catalog menus
(`Tabs and Bars` → `Tabs` → `Containers / Content / Roles / Styles`), then
pulls back smoothly to the full floating iPhone to showcase live dual-column
SwiftUI component browsing and full-screen interactive component playback.
Cards plays a 25.6-second photorealistic 3D studio path-traced showcase
(`/project-homepage/project-cards.mp4`, `-1080p.mp4`, `-1080p-av1.mp4`, and
poster `/project-homepage/project-cards.webp`) on `/projects/` and
`/projects/cards/`. Rendered via Blender Cycles OptiX with negative-fill
studio lighting, AgX High Contrast color management, and explicit Rec.709 video
color tagging over a seamless architectural cyclorama sweep, a single-row
rail-free column of 50+ upright bank cards (32 visually audited full-bleed
faces: 28 global international issuers alongside 4 curated ZZZ collector
editions) advances at a calm 0.80 s/card editorial pace as each foreground card
lifts, glides smoothly aside onto the left viewed stack, and reveals the next
card in a 32-card seamless infinite loop.

The nine project demos ship as silent, faststart 30 fps MP4s encoded without
VBV maxrate caps (pure unconstrained CRF `libx264` for 720p compact and 1080p
H.264 fallback; high-efficiency 1080p AV1 via `libsvtav1` or 2-pass
`libaom-av1` at `-cpu-used 4` for Manitoba Student Archives and Roven). The compact version
is the existing 720p H.264 encode. Large players choose one 1080p encode, using
AV1 where the browser reports smooth decoding and H.264 elsewhere. Small previews
and connections reporting reduced data usage or 3G or slower use the compact
encode. Each 1080p AV1 file fits within its 720p transfer budget. On devices
without smooth AV1 decoding, large players use the higher-bitrate 1080p H.264
file. Logos continues rendering live at its display size.

Keep the existing 720p WebP posters. Project demos start fetching after page load
when the player enters the viewport. Choose the resolution from its rendered size
(including screen density), and upgrade once if an active player expands. Resume
from its current time after an upgrade. Preserve viewport-based pausing, static
posters for reduced motion, and the existing near-viewport loading for Vision.
The self-contained
`src/ui-assets.mjs` content revision and `no-store` policy cover mutable HTML,
CSS, ESM, glasswork, and SVG favicon assets, while static media and font assets
(`.webp`, `.mp4`, `.woff2`) receive per-file content hashes (`?v=<sha256-12>`)
and are served as unmodified static bytes (`image/webp`, single-range
`video/mp4`, `font/woff2`) with `public, max-age=31536000, immutable` when
version-matched (and `public, max-age=3600` unversioned) and zero runtime
dependency on `vuelibre-logos` or `/logos/`. All routes are exclusive to
`zjz.one`.

Deploy to Oracle Chicago at `/opt/zjz-homepage` under the dedicated
`zjz-homepage` systemd unit (`127.0.0.1:18895`), retaining root-owned
0755/0644 files and directories. The `logo-atlas-tunnel`
(`23655f05-b199-4616-9bf1-8ddc7fdddf92`) Cloudflare Tunnel routes the admitted
`zjz.one` homepage, directory, project-detail, `/favicon.svg`, and
`/project-homepage/*` paths directly to `http://127.0.0.1:18895`, leaving the
`zjz.one/workspace/liquid-glass/*` and `zjz.one/workspace/logos/*` rules and
the terminal 404 untouched. Scoped Cloudflare Cache and no-RUM rules continue
to respect `no-store` and strict self-only script CSP.

## Page and visual contract

These paths on **zjz.one** share the homepage document:

- `/`
- `/project/pass-base/`

The legacy `/project/school-records` and `/projects/school-records` paths (with or
without a trailing slash, preserving query strings) return `308 Permanent Redirect`
to `https://zjz.one/projects/manitoba-student-archives/`. The legacy `/project/logos`
and `/project/logos/` paths now serve the canonical Logos project detail page
alongside `/projects/logos/`. Normalize one optional terminal slash before route
matching; do not admit extra slashes or unknown projects. Tunnel, cache and no-RUM
rules cover all admitted forms.

### Logos project detail page

The `/projects/logos/` (and `/project/logos/`) detail document renders through
`src/logos-page.mjs` (called by `src/project-pages.mjs` for `slug === "logos"`)
with the shared base stylesheet `/project-homepage/detail.css`, dedicated
`/project-homepage/logos-detail.css`, and client module
`/project-homepage/editorial-detail.mjs`.

- **Chrome & Visual System**: Mount a pure full-width Liquid Glass floating
  top bar (`<nav class="top-bar">` powered by `glasswork/lens.mjs`,
  `glasswork/refract.mjs`, `bar-backdrop.mjs`, and `lenis.mjs`, with no frosted
  glass half-mask so the entire pill stays clear Liquid Glass from scroll top to
  bottom) over an OpenAI-inspired light editorial layout (`#ffffff` primary
  canvas, `#f7f7f5` alternating editorial bands, `OpenAI Sans` typography). Drive
  smooth wheel scrolling with the exact homepage `Lenis` pattern (`virtual-scroll`
  wakeup, `cancelWheelMotion()` on navigation/keyboard/history transitions,
  `ResizeObserver` sync, and `scroll-behavior: auto` on the Logos document so
  CSS smooth scrolling never fights Lenis). Size the floating bar label
  typography two steps smaller (`clamp(0.78rem, 0.92 * var(--bar-unit) + 0.12svh, 1rem)`)
  for clean editorial proportion over light content. Extend
  `bar-backdrop.mjs` selectors cleanly for `.logos-surface` and editorial text
  so WebKit samples the light canvas faithfully beneath the floating glass pill.
  Expose five balanced links in the floating bar (`Overview`, `Taxonomy`,
  `Engine`, `Workflow`, `Live ↗` to `https://vuelibre.com/logos/`), paired with
  a minimal `Homepage / Projects / Logos` breadcrumb and primary `Visit
  vuelibre.com/logos/ ↗` CTA in the Hero.
- **Live showcase and overview**. The live VueLibre catalog accepts wheel,
  touch and keyboard input as soon as it loads. Keep the desktop frame in a
  wide 16:9 container with page gutters on both sides. Use a taller frame (up to 80svh or 34rem)
  on portrait phones so the catalog can render at its native interactive scale.
  The caption and Open Live link share the frame edges. The outer gutters
  scroll the article. The hero presents catalog size, output roles, optical
  tiers and published coverage, followed by three motivation bullets. The
  Golden-Ratio Ladder metric lists all five published ratios below its eighth-root
  step symbol; it shares the tier data with the Engine figure.
- **Catalog and References (`#taxonomy`)**. Show a category label at the left
  edge of each row's first column, and left-align its example at the start of
  the second column at the panel midpoint. The horizontal lockup is TikTok,
  the vertical lockup is the official bright-green WhatsApp artwork, the
  pictorial is YouTube, the lettermark is Netflix and the wordmark is Facebook.
  Under Contained use Pictorial (Discord), Lettermark (VK) and Wordmark (Samsung).
  Brave illustrates Emblem. Keep brand names in accessible artwork labels.
  The References tree contains three text labels only: Site Favicon, Apple
  Touch Icon and Store App Icons.
- **03 · Optical engine**. Explain φ and the ideal eighth-root step, ⁸√φ.
  Draw five equal-size reference canvases and use the precise circle-to-canvas
  ratios from the Logos asset-pipeline tier module. List the numeric targets
  only in the hero’s Golden-Ratio Ladder. The scale illustration and taxonomy
  rows carry no numeric tier captions. The other two illustrations cover the
  silhouette and the visual center of asymmetric marks. My Insight describes
  the author's preference for order and consistency in favicon presentation. Its
  paragraph is two modular type steps (1.125²) above the standard responsive
  project philosophy body size.
- **04 · Workflow**. Render a source-backed Archify 3.3.4 map, in the same light
  monochrome treatment as Nodus and Auvren. Preserve the four original groups,
  19 stages and their review loops: rank registry and dispatch; four discovery
  sources, cross-validation and classification; class routing, optical sizing,
  geometry, centering and replay; human preview, publication, revision and
  specification feedback. Append two nodes after publication in the review group:
  check Industry, Category and canonical Brand name, then screen the whole
  catalog and bind only verified same-brand, same-artwork recipients.
  Target a diagram height of about 671px at the 1440px reference width and use the shared mobile reading scale on narrower windows. Cap its height in shorter windows so the heading and complete drawing fit
  below navigation. Preserve the SVG aspect ratio. Use the homepage Story timeline’s
  scroll interaction whenever the drawing overflows horizontally. The heading and
  diagram pin below the navigation and ordinary vertical page scrolling moves the
  diagram from left to right. Scrolling back retraces the same path. The length
  of the pin equals the actual horizontal overflow; at either end the page
  continues normally. A drawing that fits adds no scroll distance. Direct drag,
  horizontal gestures, and arrow keys remain available with hidden scrollbars.
  Regenerate the source-inspection viewer from
  `docs/operations/logos-workflow.archify.json` with `archify finalize architecture`
  against the pinned Logos revision, export the light SVG and pass both exports to
  `python3 docs/operations/prepare-logos-workflow.py`. For a fresh checkout,
  download `https://zjz.one/project-homepage/logos/system-architecture.html` into
  `src/public/project-homepage/logos/` and verify `logos-system-architecture.sha256`
  there. The Mermaid and SVG share the interactive viewer's topology. Keep the
  18-second preview pulse and respect reduced motion.
  This is an editorial review and release sequence. Submit alone does not establish
  ownership or authorize every candidate for inheritance.

### Nodus project detail page

The `/projects/nodus/` (and `/project/nodus/`) detail document renders through
`src/nodus-page.mjs` (called by `src/project-pages.mjs` for `slug === "nodus"`)
with the shared base stylesheet `/project-homepage/detail.css`, dedicated
`/project-homepage/nodus-detail.css`, and client module
`/project-homepage/editorial-detail.mjs`.

- **Chrome, Scroll & Visual System**: Reuse the exact Logos light editorial
  design language (`#ffffff` / `#f7f7f5` alternating surfaces, `OpenAI Sans`,
  pure full-width Liquid Glass floating `<nav class="top-bar">` with zero
  frosted half-mask, compact `--bar-type`, `Homepage` breadcrumb and footer, and
  `Lenis` `virtual-scroll` smooth scrolling with `scroll-behavior: auto`).
  Admit `/project-homepage/detail-nodus.html` to `img-src 'self' data:` in
  `src/handler.mjs` for the Liquid Glass displacement lens, admit `.png` in
  `isImmutableStatic` (`src/ui-assets.mjs`) for content-hashed caching of
  `/project-homepage/nodus/app-icon.png`, and register `.nodus-surface` and
  Nodus editorial headings in `bar-backdrop.mjs`. Expose five balanced
  navigation anchors (`Overview`, `Architecture`, `Systems`, `Insight`,
  `Projects`).
- **Hero, App Icon & Pure Motivation (`#overview`)**: Pair the `Nodus` hero title
  directly with the high-resolution `512×512` Apple Icon Composer PNG
  (`/project-homepage/nodus/app-icon.png`) on its left in a clean iOS squircle
  frame, followed by a natural editorial lead and two action links (`Inspect
  architecture ↓`, `Explore systems ↓`). Omit both the Hero metrics strip and
  the redundant 4-device overview video from `/projects/nodus/` (keeping
  `project-nodus.mp4` synced on the `/` homepage and `/projects/` directory) so
  the Hero flows straight into a pure `01 · Motivation` section: three direct
  pain points (overcrowded third-party interfaces lacking native iOS calm and
  consistency, linearly degrading thread/turn sync across both third-party
  clients and first-party Codex remote control, and essential workflows missing
  from third-party and model-vendor apps alike) plus the desk-free thesis
  statement. Incorporate all six system introductions directly into their
  corresponding `#systems` modules rather than under Motivation.
- **Standalone Nodus app architecture**. The HTML viewer and SVG are available at their direct asset URLs.
  The map identifies the iPhone, the selected execution host, and account
  services. Edit `docs/operations/nodus-app.architecture.json`. It records the
  exact Nodus source revision and the source ranges for each component.
  Regenerate the standalone HTML with Archify 3.3.4 (`3dccf816`) using
  `archify finalize architecture` with the Nodus checkout as `--repo-root`,
  then run Archify’s `bin/export-svg.mjs` on the HTML with the light theme.
  Ship both outputs under `/project-homepage/nodus/`. Hydrate a fresh checkout
  by downloading both files named in `docs/operations/nodus-app-architecture.sha256`
  from that public path to `src/public/project-homepage/nodus/` and checking
  the manifest in that directory. When the Archify runtime changes, update
  its two script hashes in `src/handler.mjs`. The diagram opens
  without third-party assets.
- **Nodus system architecture**. The full-width diagram preserves the direct
  device control and cloud service paths. Core's Files System exposes local volumes, S3 object storage and Cloud Drive.
  The host shows four peer journals by owner: Core Action Journal, Event WAL,
  Usage WAL and Session WAL (Claude runtime). Session Archive accepts sealed
  runtime segments and archived native sessions for verified NAS storage.
  Event and Usage own independent delivery queues. Turn Sync returns history
  to Core on a separate path. Vertically center the three Shared label lines as a group. File browsing has its own authorization
  and never implies access to private platform buckets.
  All three inline Nodus diagrams use embedded OpenAI Sans and natural glyph
  widths. Connector labels have space for their text. Project detail sections
  present diagrams inline, without interactive-map buttons. The standalone
  Archify documents retain their direct URLs. To rebuild the system map, render
  the source spec with Archify against its pinned Nodus checkout, run
  `uv run docs/operations/render-project-system.py nodus <rendered-html>`, then apply
  the shared diagram typography pass described above.
- **Five Vertical Systems with Horizontal Multi-Demo Stages (`#systems`)**: Stack
  five vertical core system walkthroughs where multi-demo sections glide horizontally:
  Every Systems phone uses the opening sync screenshot’s frame: at most 23rem wide,
  82vw and the available viewport height, with the shared iPhone housing aspect ratio.
  Its five technical notes are set in reading-size type beside the capture. The
  diagram follows the notes with a single gutter. The UI gallery and paired Hub figures use the shared scroll track when their
  content overflows, with wheel, swipe and keyboard panning. Display complete captures at their
  native aspect inside the shared device housing. The UI and Event clips use
  fixed-camera captures (828 × 1800 at 30 fps). Remove the Dynamic Island from
  the encoded frames, matching the background through transitions. Files and Usage
  retain their 660 × 1434 frames at 30 fps. All four recordings use silent,
  faststart MP4 with a constant-quality AV1 encode at the same resolution as the
  H.264 version. AV1 uses libaom constant quality (CRF 30) tuned for screen content.
  The two repaired captures feed both encoders directly. Files and Usage use their
  approved H.264 clips as source. The player checks smooth AV1 decoding for those pixel dimensions
  upon entering view and requests one rendition. H.264 serves devices without
  smooth AV1 decoding. Encode to preserve interface detail at native dimensions;
  file size is a measurement, not a target. Rebuild the UI and Event captures
  and refresh all four AV1 renditions with
  `uv run docs/operations/prepare-nodus-recordings.py <raw-directory>`. Each WebP poster
  is taken from its opening frame. Align the screen to the photographic bezel aperture. The Files and Usage
  split layouts reserve exactly the shared phone width.

  1. **Part 01 — Thread Runtime Sync & Per-Turn Block Caching**: A pinned, scroll-driven horizontal glide with direct horizontal swipe starting on the live Thread operations UI capture
     (`/project-homepage/nodus/ui-thread.webp`) and sliding left to reveal the
     topology-verified animated Mermaid SVG
     `/project-homepage/project-nodus-thread-sync.svg`
     (`docs/operations/nodus-thread-sync.mmd`) illustrating `node-thread-timeline/v5`
     (`page_limit=1`, 512-frame replay ring, 100 ms delta coalescing, writer
     lease), `node-thread-history-cache/v2` (`P0 interactive + newest 8 turns`,
     `P1 live`, `P2/P3 backfill`, 4-slot preemption), `Codex 1-item quantum`,
     `64–512 KiB` RTT-paced bulk window, and RFC 8785 JCS SHA-256 SQLite v20
     stop-and-wait commits.
  2. **Part 02 — User Interface**: Each of the six screens has its original one-sentence caption beneath it.
     Five equal, responsive gaps (5–10rem) separate the figures in the gallery,
     pairing a looping dynamic iPhone motion clip (`/project-homepage/nodus/demo-ui-motion.mp4`
     + `.webp`) with five crisp static iOS 27 captures (`/project-homepage/nodus/ui-sidebar.webp`,
     `ui-model-slider.webp`, `ui-context-menu.webp`, `ui-devices.webp`,
     `ui-settings.webp`).
  3. **Part 03 — Event & Projects**: Two figures use the shared phone frame on
     the horizontal track. First comes the Event recording, followed by the real
     Projects screenshot from the supplied IMG_1576.PNG. Both have their own
     caption to the right. “Refined 3-Tier Event Hub” and “Projects” share the same
     heading style, paragraph measure, and spacing. Event covers the activity
     tiers and thread focus. The Projects caption describes only the three
     project levels: modules, components, and atoms.
  4. **Part 04 — Remote Filesystem**: The recording is paired with five short
     descriptions: File Sources, Miller Columns, On-Demand Thumbnails, Native
     Readers and Safe Remote Editing. Describe text read/write and copy/paste
     in plain language.
  5. **Part 05 — Full-Lifecycle Usage Telemetry (`Usage`)**: Looping iPhone
     recording (`/project-homepage/nodus/demo-usage.mp4` + `.webp`) showcasing
     the 28-column append-only financial ledger, `Pulse` heatmap, 25-model
     breakdown, per-event `Detail` cost rows with thread drilldown, and live
     provider `Account` quotas.
- **My Insight** follows the fifth Systems demo directly. Its three paragraphs cover personal use, the Microsoft aside, and the design principle. The author describes
  Nodus as his core project and says that since building it he spends 80% of his
  phone time using it. He explains his differences with similar apps, including
  a personal aside about the complexity of Microsoft Power Platform and Azure
  and how a CLI lets an agent simplify most operations. He closes with his
  preference for an interface that keeps attention on the work at hand.

### Auvren project detail page

The `/projects/auvren/` (and `/project/auvren/`) detail document renders through
`src/auvren-page.mjs` (called by `src/project-pages.mjs` for `slug === "auvren"`)
with the shared base stylesheet `/project-homepage/detail.css`, dedicated
`/project-homepage/auvren-detail.css`, and client module
`/project-homepage/auvren-detail.mjs`.

- **Chrome, Scroll & Visual System**: Share the exact Nodus and Logos light
  editorial design system (`#ffffff` / `#f7f7f5` alternating bands, `OpenAI Sans`,
  pure full-width Liquid Glass floating `<nav class="top-bar">` with four section links
  `Overview`, `Architecture`, `Systems`, and `Insight`, plus the `Homepage`
  breadcrumb and footer, and `Lenis` smooth scrolling with `scroll-behavior:
  auto`). Admit `/project-homepage/detail-auvren.html` to `img-src 'self' data:`
  in `src/handler.mjs` and register `.auvren-surface` and `.auvren-arch-stage` in
  `bar-backdrop.mjs`.
- **Hero, App Icon & Motivation (`#overview`)**: Pair the `Auvren` title with
  the `512×512` Apple Icon Composer PNG (`/project-homepage/auvren/app-icon.png`)
  and two anchor CTAs (`Inspect architecture ↓`, `Explore systems ↓`). Present
  three direct motivation points: enterprise IAM products (`Okta`, cloud IAM)
  target To-B teams while personal credential managers lag behind; consumer
  vaults neglect modern native UI and ship inconsistent, low-resolution favicons
  (the direct motivation behind sibling project `/projects/logos/`); and no
  existing consumer vault combines zero-plaintext agent access with a unified
  relationship graph across accounts, keys, wallets, bank cards, and bills.
- **Agent Access architecture**. The full-width, horizontally scrollable drawing
  and the standalone viewer present the same public model. An agent requests an
  action, the owner authorizes access, the Decrypt Worker releases approved
  fields, and the Inject Worker authenticates the provider request. Both workers
  filter the result before the agent receives a receipt. Keep the original
  twelve components and fifteen connections. Label the MCP gateway, biometric
  approval, envelope decryption, authenticated dispatch, destination checks,
  SSRF protection, response projection, audit and idempotent receipt handling.
  Describe each worker’s access boundary. Use **1,500 providers**
  and **17,000 actions** consistently on the homepage, directory and detail page.
  Render the public spec `docs/operations/auvren-architecture.archify.json` with Archify,
  then run `uv run docs/operations/render-project-system.py auvren <rendered-html>`
  and `uv run docs/operations/style-project-diagrams.py auvren`.
  Public labels describe responsibilities, not deployment vendors, database products,
  internal settings, source paths or protocol versions. Render short labels in
  embedded OpenAI Sans at natural width. The 15-unit edge labels follow the same
  scale on both axes. Use a 112rem desktop reading width and the shared mobile
  width adjustment. Allow room for the return path and size
  white label masks to the text. The interactive viewer lives at
  `/project-homepage/auvren/system-architecture.html`, with a release digest in
  `docs/operations/auvren-system-architecture.sha256`.
- **Systems**.
  1. Agent Access in Practice pairs the approval recording with MCP tools,
     a limited approval window, confirmation for protected credentials, fresh
     database admission, and an operation receipt.
  2. The credential graph uses the five ordinary record names. Selecting a
     record type explains its relationships in plain language.
  3. User Interface presents the login list and login detail captures.
  4. Expenditure Tracker opens with one large radial Category & Class chart
     showing all 12 categories and 41 classes. It is a static graphic. A fine
     pointer can hover to enlarge an individual node. The sample expenditure
     doughnut and dining pie follow in their original workbook colors. Their
     diameter ratio is 1 to 0.618; Coffee and Beverage contribute to Food only.
- **My Insight (`#philosophy`)** closes the page with the author’s reasons for
  building Auvren: everyday credential and expense management, automating manual
  bookkeeping, access for authorized agents, and the value of a useful tool even
  when its commercial prospects are modest.
  The second paragraph describes Android’s high degree of customization: a custom
  build can integrate with payment services at the system level to supply
  transaction details to an expense tracker. The author has built a comprehensive
  expense tracker and spending rating system. He cannot log
  every payment automatically on iOS, so the feature is experimental and
  mainly for his own use.
This presentation has no invented project descriptions.
Unknown project paths stay 404. Do not change Workspace or VueLibre catalogue data,
Selection, manufacture, publication, artwork, or running worker state.

Use L’Étude gray **#9597A7** for the document canvas and the browser's
`theme-color`. Sections with their own backgrounds keep those fills.
Follow [L’Étude](https://letude.group/) for responsive layout. Below 768 px,
use its single-column biography layout, 16 px biography gutters and 12 px floating
navigation inset. Add device safe-area insets to the compact gutters.
Use its 992 px breakpoint for the Index headline scale.

For the Index signature, use the closing title typography from https://www.wearevap.com/.
Set it in **Bandit Condensed 400**, uppercase with tight leading.
Load the exact versioned public font asset from the reference CDN:
`https://cdn.prod.website-files.com/6a3117b2b26a63be2359adc4/6a3117b2b26a63be2359adf2_Bandit-Condensed.woff2`.
Scope that font origin to this document's font-src policy; other document and
product policies remain unchanged. Serve the wheel-scrolling dependency from the homepage origin.

Open with the selected **Soft Horizon** painting (`soft-horizon.webp`), the
original 3840 × 2160 WebP. Keep the painting edge to edge and use a centered
proportional crop. Scale the opening continuously with both viewport dimensions.
It fills the viewport on typical desktop screens and is about half a viewport tall
on portrait phones and short touch landscape screens.
Use OpenAI Sans semibold for the heading. Align all four lines with the left
edge of the project names. The opening, Projects and Index share the Atoll
inset of 15 px below 1024 px and 1/72 of the viewport width from 1024 px up.
On entry, place the **top of the first line** 23.6% of the way from the fixed
bar’s lower edge to the top of the visible ABOUT capitals, which starts
78.6% of the ink height above the painting seam. Measure the gap in the
initial view, including the top bar’s safe-area offset and height. Enlarge the
base heading by three 1.125× type steps as space permits. On short screens
fit all four lines between that starting position and the upper ABOUT strokes.

Set the four lines in lowercase exactly as follows:

```text
sharp and agile in thought
open and inclusive in perspective
meticulous in detail
systematic by nature
```

Use the Index hover beige **#F6E9D9** through “in” or “by” and deep green **#17554A** for
the final word on each line. Use flat lettering throughout, without shadows,
outlines or blur.

After the biography, open Vision with the supplied two paragraphs on humanity
and ultimate direction. Use L’Étude’s orange-red **#EE382B** ground and
primary-blue **#012094** ink across two reading panels. At the top of the first
panel, place the **VISION** wordmark with the caption `HUMAN AI BLUEPRINT`
(`human`, `AI`, `blueprint`) spread across one line beneath it. Follow the
L’Étude homepage grid. On desktop the wordmark and caption share columns 6 to
−6 and the first paragraph uses columns 3 to −3. On phones the wordmark spans
the grid and the first paragraph uses columns 1 to −2, left aligned. Place the
wordmark below the fixed top bar.

Set the first paragraph (“Human civilization is still in an early stage…”) like
L’Étude’s introductory studio statement in OpenAI Sans Bold (700) with 1.05
leading and a fluid 20–32 px size. The second paragraph (“My ultimate direction
is twofold: eliminate all systemic and coordination friction, and free people
from…”) occupies the next orange-red panel, using OpenAI Sans Semibold
(600) with 0.9 leading at the main Vision body scale (24–56 px). Highlight the inline `<strong>` emphasis phrases (`value capture`,
`systemic and coordination friction` in the second paragraph, `unnecessary
friction` in the third paragraph, `invisible underlying infrastructure`, and
`lifelong pursuit`) using the About section’s biography beige **#F6E9D9**
(`var(--letude-beige)`) while inheriting each paragraph’s exact font weight and
size; leave the final two mentions of `unnecessary friction` in the fourth
paragraph and closing parenthetical note in primary blue. Retain the supplied wording, using
typographic apostrophes (`’`) and the site’s non-breaking spaced en dash
(`&nbsp;– `) convention consistently across Vision so no line begins with an
orphaned dash. Allow either panel to grow if the text exceeds the viewport.

Present the AI blueprint essay in two main paragraphs plus its closing
parenthetical note on L’Étude gray **#9597A7** in primary blue **#012094**,
with the same **#F6E9D9** beige emphasis on inline `<strong>` phrases. Open the
gray panel with the first unlabeled AI illustration pair—square
(`vision-orchestration.webp`, static modular compute routing still) and 4:10
portrait (`vision-compute-stack.mp4` with `vision-compute-stack.webp` poster,
vertical compute tower with subtle downward Klein-blue optical routing pulse
and vermilion center node response), aligned at the bottom on desktop—followed
by the third Vision paragraph (“AI makes this possible through a three-part
blueprint…”, moving directly from the three-part blueprint to recursive
self-improvement without a separate mobile-control gloss, positioned on columns
2 through 25 at 768 px and wider). Follow it
with the second illustration pair—21:9 landscape (`vision-agent-trace.webp`,
static dark-mode upright iPhone close-up displaying the live agent
tool-execution trace) and 16:9 landscape (`vision-control-plane.mp4` with
`vision-control-plane.webp` poster, angled hero iPhone displaying the Nodus /
Logos / Viarc / Auvren multi-agent control plane with subtle live spinner and
glass light motion), aligned at the top—and close with the fourth Vision
paragraph (“Ultimately, AI should become invisible underlying infrastructure…
Building toward this is my lifelong pursuit.”) set in the large emphasis scale
(32–80 px, columns 3 through 18 on desktop) directly above the warm closing
parenthetical note (“(Honestly, if we can truly eliminate unnecessary friction
and I get to contribute to that movement, I’d already be more than content :) )”)
set in a calmer editorial note scale with zero first-line indent. Preserve all
supplied words and inline emphasis phrases while applying the same typographic
apostrophes and spaced en dash (`&nbsp;– `) convention. Serve all six media
files under `/project-homepage/` through the exact `src/handler.mjs` allowlist,
pause looping videos at their static posters when
`prefers-reduced-motion: reduce` is active, and sample their WebP stills/posters
and inline emphasis color in `bar-backdrop.mjs` for WebKit liquid glass
refraction.

Match the centered 1800 px maximum-width grid of [L’Étude](https://letude.group/)
with 16 px internal gutters (26 columns at 768 px and wider; 10 columns below
768 px, stacking each illustration pair). Indent the first line of the second,
third, and fourth prose paragraphs by two reference columns, calculated from
the container width before padding, while keeping the closing parenthetical
aside flush left with the closing emphasis column. Use tight tracking in OpenAI
Sans Semibold (600) with Bold (700) intro copy, 32 px paragraph padding,
responsive row spacing and individual media column widths. Preserve ordinary
reading order and the reserved frame sizes with scripting disabled or reduced
motion enabled.

The fixed top bar sits outside the scenes. Scale the Vision wordmark to its grid column. Hide persistent scroll indicators without disabling scrolling.

## Top Bar

Top Bar (`top-bar`) is a fixed section navigation on the homepage routes; the `/projects/` directory subpage omits the top bar.
Set all five labels in black OpenAI Sans Semibold (600). The untraveled
part of the capsule uses a frosted live backdrop and a white tint with 21.4%
opacity (78.6% transparency). On both touch and fine-pointer devices, reveal Glasswork’s Native material
from the left as the document scrolls. Size the lens to the whole bar and
move only the boundary between the materials. Sample the current page behind
the capsule, including its moving sections, on Chromium and WebKit. Keep the
controls above both materials.

Native 1.28 adapts the rim to bright backdrops. Use the incoming pixel
luminance to graduate a shallow inner bevel on white, pearl grey and cream.
Keep a narrow highlight at the lip, a softer upper edge, a slightly deeper
lower edge and a clear centre. Apply this relief to both sides of the scroll
progress boundary. Both materials keep their original transmission on midtone
and dark backdrops. This brighter-background treatment is an intentional
visual adjustment to the measured SwiftUI Clear appearance in Native 1.27.
Use the SwiftUI Clear reference for the narrow upper and lower highlights,
their softer inner reflection and the contact at the rounded ends. Colour the
transmitted backdrop before adding reflected light in the same SVG filter.
Fit the lighting to the complete capsule and clip it at the scroll boundary.
Check Index grey, Vision orange and the painting on the real homepage, then
compare neutral test backgrounds with the SwiftUI capture at 3×. Use one
outer capsule, current-location semantics
and a visible keyboard outline. On WebKit paint intersecting elements in a
bounded strip and use box-relative SVG filter coordinates to refract it. Use an opaque surface when reduced transparency
or forced colors is requested. The homepage CSP admits local data images for
the lens displacement map.

Follow the [Atoll Digital navigation](https://atolldigital.com/) word roll. At
1024 px and above on hover-capable devices, the outgoing label moves up one
line and its identical copy enters from below. Reverse on pointer exit. Use
the same effect for visible keyboard focus. Both directions take 500 ms with
Atoll’s quartic ease-out. Give `.top-bar-label` a full-glyph `1.3` line height
with strict `overflow: hidden` and `clip-path: inset(0)` clipping so descenders
(`j`, `y`) never clip at rest or bleed back into the top edge after rolling out,
and drive both spans with direct `transform` values (no unregistered custom
property `calc()` indirection) for reliable WebKit and Chromium transitions.
Expose a single link name to assistive technology. Both copies use black ink
throughout the roll. Keep lettering still on touch devices and when reduced
motion is requested.

Use the available width between the navigation gutters and safe-area insets,
up to 550.4 px. At 1440 × 900 the capsule is 54 px tall, with 6 px padding,
8 px gaps, a 27 px radius, 42 px link boxes and 22.5 px type. Scale the fluid label size by one
1.125× type step. Cap the vertical
padding as the bar widens so its desktop height-to-type ratio follows the phone.
Size each link to its label plus an equal share of the remaining space.
Measure spacing from the end of one label to the start of the next. At a
390 px viewport the bar measures about 366 × 39 px. At 320 px it measures
about 296 × 31 px. Scale the bar geometry and type with both width and height.
Keep labels at least 14.4 px and extend touch areas transparently to at least
44 px high. At widths of 304 px or less, use two
centered rows with the same label gap in each row and separate touch areas.
Let the opening type continue to scale to avoid horizontal overflow.
Keep the bar visible from the opening painting through the end of the page.

About targets the top of the opening painting.
Vision targets the wordmark at the start of the human essay.
Projects opens the featured project list after the AI essay. Story opens the
biographical timeline between Projects and Index.
Index targets the list of links at the end of the page.
The fourth link, its section landmark and its fragment all use Story (`#story`).
Measure progress against the entire document across all five sections.
Share one horizontal fill position across both rows on very narrow screens.
Update current-location semantics on scroll, resize and history restoration.

## About

At the painting/biography seam, set one accessible uppercase ABOUT title in
OpenAI Sans Bold. Align the ink with the Projects gutter and size it to clear
the four introductory lines. At the top of the page 78.6% of the visible
capitals sits above the seam. As the seam approaches the bottom of the fixed
bar, continuously reduce that fraction to 38.2%. Color the upper strokes
biography beige. Knock the lower strokes out of the beige surface to reveal
the same underlying painting, with its current crop and viewport alignment.
On phones extend the painting just far enough to cover the stencil on first
paint. Keep space below the stencil for the biography and a single heading
name for assistive technology. In static and reduced-motion layouts use the
initial split and scroll the painting with its section.

Place the biography after the opening and before the Vision title. Fill
the section with Index’s hover-text beige #F6E9D9, shared with the opening type.
Use one static paragraph in OpenAI Sans with black text and orange-red #EE382B for every punctuation mark,
including contraction apostrophes. Keep the biography as an accessible region.
Use a native text selection with orange-red #EE382B as its background,
beige #F6E9D9 for the selected words and blue #012094 for selected punctuation.
Set the highlight to 99.8% opacity to avoid WebKit’s automatic wash for fully
opaque selection backgrounds.

At 768 px and wider, place the paragraph between 38.2% and 88.6% of the
section’s width, measured from the left edge. Below 768 px, use the full
single column within the content gutters. Scale the font with both viewport
dimensions, increasing the responsive base by one 1.125× type step to a
maximum of 36 px. Scale vertical padding from 60 to 80 px with width.
Use the same spaced en dash (` – `, with a non-breaking leading space `&nbsp;– `
in multi-line prose to prevent orphaned leading dashes) across the biography,
Vision, Projects, Story, the `/projects/` title and the `lyo` Index link. This follows the [Australian Government Style Manual’s en dash
convention](https://www.stylemanual.gov.au/grammar-punctuation-and-conventions/punctuation/dashes)
for introducing a clarification. Keep dash usage restrained in Story rather than
relying on repetitive em dashes. The [L’Étude stylesheet](https://letude.group/_app/immutable/assets/0.THoHT2ZU.css)
defines the shared gray, blue, orange-red and beige.

## Projects

Use the [Atoll Digital homepage](https://atolldigital.com/) Work composition
with its opening rule and four divided rows. Set the lowercase heading “projects”
in OpenAI Sans Semibold without a section number. Projects uses light gray
#F0F1F4 and #091423 ink.
Use OpenAI Sans for the project names, subtitles and supplied descriptions.
Feature Manitoba Student Archives, Nodus, iOS OTA and Auvren in that order.
Keep each name at its expanded size throughout the fold at a given viewport.
Use the reference’s uppercase Medium subtitle with 1.5 line height and normal
tracking. Below 1024 px it is 14 px with 10 px top spacing. On desktop it
is 0.972222vw with 0.3vw spacing. Use Regular for the description, with
−0.01em tracking, 18 px/1.25 and 20 px top spacing on mobile, and
1.25vw/1.33 with 2vw top spacing on desktop. Use the site’s OpenAI Sans faces
in place of the reference’s Lay Grotesk Trial files. Both sites measure
18.67/24 px (subtitle/body) at 1920 CSS px, 19.91/25.6 px at 2048,
24.89/32 px at 2560 and 37.33/48 px at 3840. A 3840-pixel-wide panel
at 2× with a 1920 CSS px viewport uses the 1920 sizes.

Atoll clips its copy at the lower edge of a linearly shrinking row. Use that
same scroll-driven aperture for the detail within the taller custom paired
layout. The first lines remain readable as the last lines are cropped, and
the same lines return on reverse scroll. Keep titles readable throughout.
Keep the stack anchored under the bar while the projects fold. Each of the
first three entries collapses to a full-width title strip, with its subtitle
alongside. Hold all three strips through the fourth project’s reading interval. When that project
folds, narrow the four entries into columns and raise the right entries beside
their partners. The strips regain compact row height during this handoff.
Reserve the first fifth of each subsequent project’s interval for reading.
Reverse the same geometry when scrolling back. Fit the fourth preview and
text below the three strips. In shallow windows the unused lower part of an
expanded row may extend below the viewport. On desktops at least three
times as wide as tall, share the caption line and limit the gap before the
paragraph to 6% of viewport height. Below 1024 px, allow the reader to scroll
each full-width preview and its complete text past a sticky project title.
Use whitespace alone between each mobile homepage project title and its demo.
The four titles collect in one column below the bar and release with the list.
Use native touch scrolling and reverse the fold on upward scroll. Exceptionally
short desktop windows, reduced-motion and no-script layouts use natural flow.
Below the four featured entries, place Viarc first and Logos second,
each with one 16:9 thumbnail, a plain-text heading and a corner link to its detail page. In the paired layout, read across the footer
as Viarc, its image, Logos, its image, then “See more” at the far right.
In the single-column and static layouts, each thumbnail occupies one third of
the content width between the Projects gutters, with its name underneath.
Use an ordinary link to https://zjz.one/projects/.
Omit the project counter and inline archive.

Keep every visible preview at 16:9. Anchor it to the right on desktop at 61.8%
of the page width (`61.8vw`), scaling the expanded row height proportionally to
fit the 16:9 preview plus row padding, and give the remaining width to the text.
At 1440 × 900, use 20 px gutters, a roughly 890 × 501 px expanded preview, a
541 px expanded row, 60 px titles and Apple-aligned continuous media corners
(`--work-media-radius`: `18 px` below 1024 px, `clamp(20 px, 1.666667vw, 28 px)`
from 1024 px up — `24 px` at 1440 px — with `corner-shape: squircle`). Give
homepage footer `.project-thumbnail` tiles proportionally scaled Apple corners
(`--work-thumb-radius`: `12 px` below 1024 px, `clamp(10 px, 0.972222vw, 18 px)`
from 1024 px up, `corner-shape: squircle`).
On the homepage and in the Projects directory, project names are plain headings.
The full preview opens the existing player in a native dialog. A frosted,
rounded-square arrow at the top right links directly to the project detail.
On desktop the button fades in and scales up when the tile is hovered or
focused. Hovering the button brightens the glass and nudges the arrow up and
right. On touch the arrow stays visible with a hit area of at least 44 CSS px.
Mouse and touch activation of the preview do not paint a selection frame.
Tab focus on the preview shows a short, underlined action label.

The enlarged viewer keeps the same project link in its top-right corner.
Clicking the rest of the demo or its backdrop, pressing Escape or activating
the accessible Close demo action dismisses it. Return the player to its
original tile. Restore keyboard focus to the opener after keyboard use.
Touch follows the browser’s native focus behavior.
Featured previews, footer thumbnails and directory rows share this behavior.
The scrollable Nodus and Logos diagrams retain a plain Close text action.
The RAG detail diagram opens in the shared full-screen dialog.

In each compact half, size the preview from the row’s
inner height and derive its width at 16:9. Give the caption the remaining
space. Keep the natural width and size of the title lettering. Reserve enough
space for the longest word in the first title, and keep “Student Archives”
together when the row has room for fewer than three title lines. Hide its subtitle
as the desktop cell reaches half the viewport width and restore it on expansion.
When the caption needs more room, use the largest 16:9 preview that fits beside it.
Starting at 1024 px, pin the featured rows at the lower edge of the top bar,
including its safe-area offset. Release the compact pair of rows when the fourth fold
completes. Keep the footer in document flow immediately below the two rows.
Use a viewport of scroll for each project’s stage. Manitoba Student Archives and
iOS OTA settle on the left.
Nodus and Auvren narrow toward the right and rise beside their partners as
they clear the left cell. All movement follows scroll progress in either
direction, easing into and out of each position. In the compact state the four
projects form two equal-width columns separated by one shared inset. Each row
occupies 38.2% of the distance from the bar’s bottom to the dynamic viewport
bottom. Together the rows occupy 76.4%. Use the remaining 23.6% for the footer,
including its vertical gutters. Size the thumbnails from the net footer height
at 16:9. Each standalone heading takes its natural width to the left of its
image and aligns with its top. Use the Projects gutter between consecutive
headings and images. Only spare space before the right-aligned directory link
expands. If a tall viewport cannot accommodate the two full-height previews,
fit them in the space remaining after both headings, gaps and button. Keep
the link aligned with the bottom of the images. At the end
of the fourth fold, the viewport bottom meets the start of Story. On tall
windows, the expanded rows start at least half the available height so the fold always shrinks. Fit the long first
name within its cell. At smaller widths, expanded media fills the content
width between the 15 px Projects gutters. Derive its height at 16:9.
Place the 32 px mobile title above its preview for the sticky fold. In the
static layout, retain 20 px row padding and the name below the preview.
Keep the media slots empty. Let the supplied text determine the height of
each mobile entry. Animate the directory link lettering and corner arrows on hover. Keep the final
row on mobile and support native keyboard navigation with or without scripting.

## Projects directory

Projects uses the canonical URL `https://zjz.one/projects/`. Both singular and
plural paths serve the directory directly, with and without a trailing slash.
Keep the listed legacy project URLs on the homepage. Include both directory
spellings in the existing Chicago tunnel, no-store and no-RUM page rules.

All eleven projects have dedicated minimalist detail pages using canonical URLs
`/projects/{slug}/` rendered from the shared `detail.html` template during UI asset
preparation:

- `manitoba-student-archives` (`Manitoba Student Archives`)
- `nodus` (`Nodus`)
- `ios-ota` (`iOS OTA`)
- `auvren` (`Auvren`)
- `viarc` (`Viarc`)
- `logos` (`Logos`)
- `cartofolio` (`Cartofolio`)
- `swiftui-ios` (`SwiftUI iOS`)
- `cards` (`Cards`)
- `roven` (`Roven`)
- `rag` (`RAG`)

Both singular `/project/{slug}` and plural `/projects/{slug}` routes serve each
page directly, with and without the trailing slash, supporting GET, HEAD and query
strings. Legacy `/project/school-records` and `/projects/school-records` (with or
without trailing slash) permanently redirect (`308`) to
`https://zjz.one/projects/manitoba-student-archives/`. Homepage and directory
preview arrows link to these canonical detail URLs. Unknown slugs
and additional path components return 404. Admit all eleven route spellings and
the legacy redirect spelling in the existing tunnel, cache and no-RUM rules.

Use the browser titles `Junze`, `Junze - Projects` and
`Junze - Projects - {Name}` (for example `Junze - Projects - Nodus`) for the
homepage, directory and detail pages, respectively. Render all eleven detail
documents from one shared template using the existing project records during UI
asset preparation. The resulting static HTML remains readable with JavaScript
disabled.

Publish the project list as readable HTML. The homepage and directory use the
same project records. Keep the four featured projects first, followed by Viarc,
Logos, Cartofolio, SwiftUI iOS, Cards, Agentic Memory System (subtitle suffixed with
`· Archived`), and Roven last. Render the supplied text and reserve one 16:9 media
space per project. Use the homepage Projects colors, type, gutters and dividers without the fixed
top bar. Every directory row stays fully expanded in normal flow with its 61.8vw 16:9
preview anchored on the right on desktop.
On narrow screens, show the title, full-width preview, subtitle and detail in that order.

The Agentic Memory System (`slug: "rag"`) directory preview and project detail show the fresh
five-layer systems architecture of `z-memory` from `docs/operations/rag-memory.mmd` (01 Agent &
Multi-Tenant MCP Gateway, 02 OpenViking Three-Tier `L0 → L1 → L2` Retrieval & Tri-Domain
`Memory / Knowledge / Skill` Separation, 03 Non-Blocking Capture & Multi-Device Archive,
04 Autonomous Six-Worker Pipeline & `runtime-ops` Rail, and 05 Telemetry & Closed-Loop
Adaptive Decay / Redecision Governance) in the 2480 × 960 black-and-white artwork
`src/public/project-homepage/project-rag.svg`. The directory contains its full
width inside the existing 16:9 preview. The detail page uses the editorial
scrollable stage and native dialog. Each Mermaid group, node, directed edge
and dashed relationship retains its ID. SVG animation traces the edges on an
18-second cycle. Regenerate all four diagrams with
`python3 docs/operations/render-wave-two-diagrams.py` on macOS.

On `/` and `/projects/`, the **Logos** preview embeds the live VueLibre Logos showcase
(`https://vuelibre.com/logos/?embed=showcase`) inside a lazy-loaded, non-interactive
`<iframe>` (`pointer-events: none`, `tabindex="-1"`, `aria-hidden="true"` on directory rows), while
the preview surface enlarges the live demo and its top-right arrow navigates to
`/projects/logos/`. Normal wheel and touch scrolling remains available in the list.
On `/projects/` and `/projects/cartofolio/` (in `.detail-demo-frame`), the **Cartofolio**
preview plays a pre-recorded, zero-latency seamless looping 16:9 video
(720p, 1080p H.264, and 1080p AV1 renditions, 8.4 s at 30 fps + `faststart`,
paired with `/project-homepage/project-cartofolio.webp` poster) composed from full-screen
macOS Safari captures of the live Cartofolio Chinois Shanghai showcase (top-aligned `16:9`
crop scaled to `1920×1080`, unified right-panel Liquid Glass across every surface) with all
AMap vector road tiles, Shanghai street labels, Hotels & Dining map pins, and list/room
thumbnails loaded, cycling smoothly between **Hotels** and **Dining** with a simultaneous
progressive fade ("渐进隐去") cross-dissolve and lazy-loading cleanly on viewport approach
via `media-loader.mjs` (honoring `prefers-reduced-motion`).
In `src/handler.mjs`, `frame-src 'self' https://vuelibre.com` covers the homepage, `/projects/`,
and all `/projects/{slug}/` detail pages. When `embed=showcase` is active on
`/logos/`, hide `#demoGlassBar`, skip search-bar lens initialization, scale layout
metrics proportionally to the iframe width (`--unit: calc(100vw / 1440)` without
mobile floor clamps), and smoothly auto-scroll the catalogue via
`requestAnimationFrame` so brands and native SVG previews cycle live. Pause
embedded showcases when offscreen (via `IntersectionObserver` + `postMessage` from
`directory.mjs`), when the document is hidden, or when `prefers-reduced-motion: reduce`
is active; on standalone detail pages without `directory.mjs`, the Cartofolio showcase
auto-activates cleanly after its initial parent-controller handshake window.

Use the homepage’s Lenis wheel damping and native touch scrolling. As input
settles close to a row’s reading position, ease that row to the center of the
viewport. Leave distant positions and rows taller
than the available space free to scroll. New input interrupts alignment.
Keyboard navigation, history restoration, reduced motion and script-free
reading preserve browser control. Verify all four URLs and test near and far
stops, reversal, interruption, long rows and mobile overflow.

## Story

Place Story between Projects and Index on the warm biography beige **#F6E9D9**
with black ink and orange-red **#EE382B** milestone accents, reusing About’s
exact paper and accent tokens without introducing new palette colors.
Meet Projects (#F0F1F4) above and Index (#9597A7) below with clean solid color
boundaries—no horizontal border lines and no blurred gradient fades. Keep the
accessible landmark `<section class="story" id="story" aria-labelledby="story-title">`
with `scroll-margin-top: var(--bar-bottom)` and open it above the timeline
runway with the lowercase display heading `story.` set in OpenAI Sans Semibold
three modular `--type-step` (`1.125³`) steps smaller than `projects`
(`calc(min(23vw, 45svh) / (var(--type-step) * var(--type-step) * var(--type-step)))`)
with wider `0.02em` tracking, aligned to the shared left inset
(`var(--project-inset)`), with a decorative orange-red (`#EE382B`) trailing
period (`aria-hidden="true"`).

Present thirteen chronological entries from `2014` through `2025 – Present` grouped
into four unnumbered acts (`Detour`, `Reckoning`, `Grounding`, `Clarity`),
preserving the personal relationship, startup/crypto venture, and simultaneous
love-and-career reckoning arc alongside the post-2022 rebuild. Set
all Story copy, years, act labels, watermarks and the closing reflection in
**OpenAI Sans**, scaling both years and body typography together to match
Vision’s readable editorial hierarchy (`1.2rem–1.5rem` body on mobile,
`1.2rem–1.85rem` body on desktop with larger bold years above every entry).
Omit item index numerals, progress counters, a center vertical guide line and
any bottom coordinate axis ruler.

On desktop viewports (`width >= 1024 px` and `height >= 620 px`) with scripting
enabled and standard motion, let the oversized `story.` heading scroll naturally
out of view above a `560dvh` scroll runway that pins a full-viewport (`100dvh`)
stage so normal vertical scrolling (including Lenis wheel
smoothing) smoothly scrubs the horizontal track from left to right and reverses
cleanly on upward scroll. Anchor all thirteen nodes to one central `1 px`
horizontal spine with nodes branching alternately upward and downward on
vertical stems, giving the five major milestones (`2014`, `2020.03.08`, `2022`,
`2024`, `2025 – Present`) longer orange-red stems, orange-red anchor dots and
larger orange-red bold years. Display unnumbered low-contrast act watermarks
moving in parallax behind the spine, an active act label in the top right, and
left/right arrow keyboard navigation while inside the section. Follow the
timeline with a concise closing reflection on the same #F6E9D9 surface, aligned
with About’s editorial reading column.

Clip horizontal overflow inside Story on desktop (`overflow-x: clip`) so
document width always equals viewport width without breaking sticky positioning.
On narrow viewports (`width < 1024 px`), short desktop windows (`height < 620 px`),
reduced motion or script-free reading, present all thirteen entries in a clean
single-column vertical archival timeline with a left spine and full readable
copy, followed by the closing reflection. Include Story surfaces and copy in
`bar-backdrop.mjs` so WebKit’s liquid glass top bar samples the section accurately.

## Index

Use L’Étude gray #9597A7 and primary blue #012094. Start with the links and
give the panel an accessible Index label. Align every resting link label with the project names using the shared
left inset. Use
OpenAI Sans Semi-Bold (600) and L’Étude’s fluid headline sizes. Below 992 px
the reference scale is 8vw bounded to 24–28 px. At 992 px and above it is 4vw
bounded to 28–56 px. Further size the type within the width available for the longest label,
including its arrow, the side insets and the hover shift. The longest label
measures less than 18 em in both the loaded face and the system sans-serif.
Continue scaling the type with the viewport through narrow phones. Use 1.05
leading and a gap of half a line height between entries.

Size Index to one dynamic viewport on desktop. Below 1024 px, give Index
the same responsive height as the opening painting, including in landscape.
Keep the links at the start of the panel and the signature at its bottom.
Reserve top-bar clearance where the bar overlaps the panel at document end.
When Story and Index share the last available scroll position, preserve the
explicitly focused, visible fragment as the current navigation destination. Fit both elements into the available
height on short screens.

Close Index with the single-line signature **JUNZE ZHOU** in L’Étude’s
orange-red **#EE382B**. Native text selection uses **#CCFF00** behind black
letters. Keep a floating-point sRGB alpha just below one to avoid WebKit’s
selection wash while painting the exact lime. Clip the selection to the
capitals and equal optical insets at J and U. Align the start of JUNZE
and the end of ZHOU with the shared left and right Projects gutters
(15 px below 1024 px, 1/72 of viewport width on desktop). Set the signature
in Bandit Condensed 400 with one ordinary space and the font’s natural spacing.
Fit the entire name uniformly between the gutters. When height limits the
size, center it between those gutters. Align using the visible bounds of
the capitals and reserve a gap between the links and signature.

Give each link an upward-right arrow immediately after its label, with a
nonbreaking space so the arrow stays with the trailing word. Open all three
destinations in a new tab. Disable text selection on the links. On hover
use L’Étude’s orange-red #EE382B highlight and beige #F6E9D9 text on the
inline label and arrow. Shift the label and arrow right by up to 24 px using
the Workspace Logos menu’s 400 ms entry, 600 ms exit and easing. Reserve
the space for the movement so the hit area stays in place.
Show the same state on keyboard focus on hover-capable devices. Keep a visible
focus outline on all devices. For reduced motion, apply the state immediately.

| Link label | Destination |
| --- | --- |
| project deep dives | `https://zjz.one/projects/` |
| vuelibre logos collection | `https://vuelibre.com/logos/` |
| master resume | `https://zjz.one/master-resume/` |

## Scroll behavior

The [Opalhaus reference](https://opalhaus.framer.website/) uses a viewport-fixed
image layer behind its in-flow hero heading and following sections. REA 6.9.0
captured the opening and subsequent scroll states. Keep the painting fixed
behind the responsive opening. Display all four lines together from first
paint as one accessible heading. The heading scrolls with the document, with
constant opacity in both directions. Disable mouse and touch text selection
on the opening heading. The About section follows the opening immediately,
and the Vision title follows About.

The [Atoll homepage](https://atolldigital.com/) uses Lenis 1.1.18 with default
wheel smoothing. Serve that version’s MIT-licensed ES module locally as
`lenis.mjs`. Each vertical wheel delta adds to a target. Lenis applies its
time-based damping (lerp 0.1) to the document’s actual scroll position.
Feed its clock from the homepage animation frame before rendering scene,
project and navigation progress. Run the frame while wheel motion settles.
Touch and keyboard navigation use the browser, and reduced motion uses native
scrolling for all input. Section jumps and history traversal cancel wheel inertia.

When the top of the orange intro reaches the viewport top, its masthead
reaches its normal clearance below the top bar. Hold its vertical position
and slide the wordmark and caption together to the left while the first human
paragraph rises with native document scrolling. Clear the masthead before
the paragraph enters its space. Reverse both movements on upward scroll.
Use the shared scroll frame for these transitions and recalculate their bounds
on resize, font load and history restoration. Reduced motion and script-free
reading retain the static Vision layout.

The two orange-red panels scroll directly into the gray AI blueprint essay and
its four illustration frames. Keep all four main paragraphs and the closing
parenthetical note in the same native reading order on desktop, mobile, with
reduced motion and with scripting disabled.

## Acceptance and publication

Check Chromium and WebKit at desktop, tablet, narrow phone and landscape sizes:
opening height and proportional painting coverage, exact lowercase copy,
shared left alignment of the opening lines, project names and Index labels,
23.6% first-line alignment between the top bar and the upper ABOUT strokes, both sampled
colors, flat type and actual font loading. Check the complete heading on entry and during scrolling, mouse drag
and double-click selection, fixed image bounds, and the About stencil at both endpoint splits and mid-scroll. Check that its
lower pixels register with the underlying oil painting. Check the gray canvas and theme metadata,
the biography column on both sides of the 768 px breakpoint, static text,
orange punctuation and the orange, beige and blue selection colors. Verify
the #about link returns to the opening. Check the Vision entrance, caption, synchronized horizontal exit and rising copy, panel colors and bounds, type hierarchy,
complete paragraphs in both scroll directions, keyboard and wheel scrolling, resize,
history restore, reduced motion and no-script.
On a touch viewport, scroll the bottom of the Vision agent-trace image through
the middle of the bar in both directions. Wait for the visible still to decode
before sampling its pixels on a cold page load. Verify that the revealed
portion uses the same displacement lens as desktop, and the remaining
portion stays frosted. Verify the opaque accessibility mode.
Check all five navigation targets, equal gaps between labels, initial/halfway/final progress,
black lettering across both glass materials during the word roll, hover entry and exit, keyboard focus, deep links, and keyboard and touch navigation.
Check the order of the four featured projects, desktop scroll compression and
reversal, compact row heights against the viewport below the bar, footer placement, natural heading widths and compact subtitle visibility, continuous clipping of opaque paragraphs in both directions, the three title strips, fixed reading position and final pairing, the mobile title stack and
static reduced-motion layout. Verify both compact thumbnails and the directory
link fit within the completed viewport. Check single-column thumbnail sizing and
follow the link with and without scripting. Check the three responsive Vision
paragraphs, their first-line indents and the order, size and proportions of all four frames.
Verify one wheel impulse keeps moving over multiple frames, slows to its target,
and yields immediately to a navigation jump or reduced-motion change.
Check Index order, colors, hover highlight, selection handling, inline arrows, new
tabs, the first link’s offset below the bar, the responsive panel height and single-line links
in portrait and landscape. Verify the orange-red signature, its lime-and-black selection and bottom alignment. Check that it
keeps its natural word spacing after resizing and clears the links through 4K.
Run `tests/project-homepage-bar.browser.mjs` and `tests/project-homepage-motion.browser.mjs`
against the preview and the public URL
with `PLAYWRIGHT_MODULE` set to an installed Playwright module.
There must be no horizontal document overflow or browser errors. Test the homepage and directory
page routes in both slash forms, HEAD, query strings, methods, unknown paths and
host isolation, plus the existing UI revision and static delivery tests. Verify
the public painting response uses the admitted WebP bytes. Recheck catalogue
and Workspace responses after deployment. Compare implementation with this
document, commit and push to GitHub and the existing NAS Logos backup.

## Previous publication receipts

In the 1.28 white-background check, both straight edges of the previous bar
and its centre reached 255. At 1440 × 900 and 3× pixel density the updated
Native face reads 251 in the clear upper interior and the lower bevel reads
220. The frosted half reads 252 and 228 at the same depths. Chromium and
WebKit reproduce these values on the controlled white backdrop. The browser
regression also checks the 1× lip, bevel and face on both sides of the mask.

For Native 1.27, sample the first 6 CSS px inside both straight edges at 3×
on black, sRGB 128 grey and white. Compare the red channel with the same
rows of the 52 pt SwiftUI Clear capsule in the iOS simulator captures.
Across the three neutral backgrounds, the homepage's mean absolute error in
0–255 levels fell from 13.19 to 1.04 in Chromium and from 11.53 to 1.11 in
WebKit. This measurement covers the two rim profiles.

The earlier [Native glass comparison](project-homepage-native-comparison.png)
documents the retired homepage renderer.

Code commit `a171326` updates both the visible availability date and page
description to November 18. The changed document is deployed through the
existing Chicago service. All eleven public paths, including both slash forms,
return the updated copy; the five focused route and UI revision tests pass.

Code commit `d58a8ba` is deployed in the existing Chicago service. The two
changed runtime files match the reviewed source bytes. Compiled UI revision:
`e49e7fdb9d2a46eec688`.

All 20 focused Node tests pass. Chromium and WebKit each verify synchronous
horizontal title motion and vertical scene reveal at four intermediate scroll
positions in six viewports (1440×1000, 1920×1080, 820×1180, 390×844, 320×568,
844×390). Both movements have the same normalized displacement. Initial/final
composition, reverse scrolling, native input, restored-offset consistency,
reduced motion, no-script and all eleven page paths pass: 16 local and 16 live
groups, without product browser errors. Screenshot helpers are kept separate
from strict-CSP console checks because Playwright injects a screenshot stylesheet.

All 38 public HTTP checks pass: eleven page paths with GET, GET plus query and
HEAD; unknown projects and extra project slashes remain 404; Workspace and Liquid
Glass still return 200. Both slash forms return the same document directly with
no-store and no injected RUM script. Tunnel version 7 replaces the single
Homepage matcher with its optional-terminal-slash form. The existing scoped
cache and no-RUM rules cover both forms; unrelated rules are unchanged.

Catalogue revision 229 remains byte-exact, SHA-256
`c1f862eb91673c3507254edd0f52f38b777f4ef0d7f5abe3bfb0442e59e0873e`.
No catalogue record, product, Selection or manufacturing worker changed.

The site maintenance checkout is `/Users/lyo/Documents/Logos-engine-6`, branch
`codex/engine-6`; preserve the separate pinned `/Users/lyo/Documents/Logos`
manufacturing checkout. Source is published to GitHub and the existing NAS Logos
backup. Current evidence is in ignored `runtime/project-homepage-sync/`.
