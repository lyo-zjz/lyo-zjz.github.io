export const waveOneContent = {
  'manitoba-student-archives': {
    media: 'student-archives',
    background: [
      ['Black Hole (1989–1994)', 'Most records were DAT files, and layouts varied by school. I identified the recurring field patterns and wrote decoders to extract the student and course data needed for transcripts.'],
      ['Microfiche (1955–1969)', 'When the film was scanned again, some frames overlapped, obscuring grades and making OCR unreliable. I isolated the affected pages and cropped them before extraction.'],
      ['Saved Paper Files (1969–1989)', 'Paper forms varied by school and district, and Document Intelligence struggled to read them consistently. I proposed using a local OCR model. When that proposal went no further, I built a rule-based classifier and identified more than 300 distinct layouts.'],
    ],
    diagrams: [
      { title: 'Black Hole', src: '/project-homepage/project-student-archives-architecture.svg', width: 2120, height: 440,
        alt: 'Decode school-specific records, normalize fields, group by name and birth date, review unparsed lines, and export transcripts or validated CSV.' },
      { title: 'Microfiche', src: '/project-homepage/project-microfiche-architecture.svg', width: 2120, height: 500,
        alt: 'Sample page widths, exclude scan margins, flag pages above 1.03 times baseline, crop, review and send the batch to OCR.' },
      { title: 'Saved Paper Files', src: '/project-homepage/project-saved-paper-files-architecture.svg', width: 2120, height: 750,
        note: 'Layouts varied even within one school, so each page was classified separately.',
        alt: 'Split files into pages and seed common templates. Review clusters of five unfamiliar pages for study. Return low-confidence pages to source for rescanning, file matches and hold unknown pages.' },
    ],
    specs: [
      [
        [
          "Input dispatch",
          "The selected format determines the fixed-width, CSV or spreadsheet reader."
        ],
        [
          "Reconciliation",
          "Repeated student keys merge distinct courses within one parsed input."
        ],
        [
          "Batch gate",
          "Integration requires exactly 11 fields per CSV data row."
        ]
      ],
      [
        ["Detect", "Compare the page’s content width with the batch baseline to flag possible overlap."],
        ["Isolate", "Save flagged pages separately and retain their source page numbers."],
        ["Crop", "Trim the affected scan before OCR."]
      ],
      [
        ["Study", "Append representative pages to a named template."],
        ["Classify", "Compare page features with the template library. Route ambiguous matches to review."],
        ["Extract", "Pass classified documents to Document Intelligence for OCR through Power Automate."]
      ]
    ],
    highlights: [
      [
        "Unparsed-line sidecar",
        "Inspect source lines that failed the selected parser."
      ],
      [
        "Schema-checked integration",
        "A malformed row stops the merged CSV export."
      ],
      [
        "Appendable template library",
        "New examples extend the stored training set."
      ],
      [
        "Traceable routing",
        "The classification log records failures alongside accepted moves."
      ]
    ],
    tags: [
      "Fixed-width decoding",
      "Template study",
      "Confidence margins",
      "Archival receipts"
    ],

    lead: 'Turning four decades of student records into structured data for transcripts and an archive portal.',
    overview: 'Three formats across four decades',
    intro: 'I decoded Black Hole records directly and preprocessed the two scanned collections for OCR. Since the data platform and portal both ran on Power Platform, I used Power Automate to send classified scans to Document Intelligence and deliver the extracted records to the portal.',
    systems: [
      ['Black Hole', 'Decoding challenges', {
        issues: [
          ['Birth dates', 'The order of day, month and year varied. I used each school’s layout to read the date and store it as DDMMYY.'],
          ['Spaces and zeros', 'Extra spaces shifted fields, and stray zeros obscured grades. I added rules to recover field boundaries and normalize the marks.'],
          ['Course codes', 'Four-digit codes did not always appear where expected. I handled known patterns separately and flagged unresolved lines for manual review.'],
        ],
        reflection: 'My department originally needed only Word transcripts for student records requests. I also created a CSV for each school so other teams could reuse the data. The Power Platform team later imported those files without reprocessing the records.',
      }],
      ['Microfiche', 'Find the overlaps before OCR', 'A width check flags unusually wide scans for inspection. Each flagged page keeps its source reference so the operator can crop the correct frame and trace it back to the original.'],
      ['Saved Paper Files', 'Match the layout before extracting the grades', 'The classifier compares a page with studied examples and records its decision. Close matches go to review and unrecognized forms are held separately. Power Automate sends the classified documents on for OCR and delivers the resulting records to the portal.'],
    ],
    philosophy: 'Keep the source recoverable and the decisions reviewable',
    closing: 'Retain unparsed input, make confidence visible, and separate automated routing from final filing.',
  },
  viarc: {
    media: 'viarc',
    motives: [
      "A running VPN can still have incomplete routes or DNS settings.",
      "Remote access needs device ownership, a bounded session and desktop capture permission.",
      "A portrait phone has little room for a full desktop. Changing host window placement also creates a restoration obligation."
    ],
    thesis: "Give networking, remote display and location their own admission and recovery rules.",
    diagramGuide: "Start at the Viarc app and follow the three independent branches. The dashed window path identifies the demo revision. The location loop returns a device observation to the map.",
    notes: [
      [
        "Mesh readiness",
        "Routes, addresses, MTU and split DNS must be applied before the provider reports ready."
      ],
      [
        "Window switching",
        "The demo workspace waits for a fresh video keyframe after changing the host capture display."
      ],
      [
        "Location evidence",
        "Set and Restore express intent. A device reply confirms application and Core Location supplies a separate observation."
      ]
    ],
    specs: [
      [
        [
          "Packet path",
          "NEPacketTunnelFlow exchanges complete IPv4 and IPv6 packets with the native engine."
        ],
        [
          "Readiness",
          "The engine must be running with its effective network settings applied."
        ],
        [
          "DNS scope",
          "The extension applies split DNS for mesh destinations."
        ]
      ],
      [
        [
          "Admission",
          "The service grants a bounded remote-network lease for the device owner."
        ],
        [
          "Media and input",
          "Sunshine hosts capture and encoding. Moonlight decodes the stream and returns input."
        ],
        [
          "Phone workspace",
          "The demo revision fits a chosen window to a portrait virtual display and journals its prior placement."
        ]
      ],
      [
        [
          "Intent",
          "MapKit supplies the coordinate or Restore action."
        ],
        [
          "Transport",
          "Pinned HTTPS reaches the paired host that owns the developer session."
        ],
        [
          "Readback",
          "A fresh Core Location observation is tracked separately from the host response."
        ]
      ]
    ],
    highlights: [
      [
        "Independent leases",
        "An admitted session expires at its existing deadline."
      ],
      [
        "Private Remote Link",
        "The remote transport operates inside the app."
      ],
      [
        "Keyframe handoff",
        "Display switching waits for a frame from the selected source."
      ],
      [
        "Recoverable placement",
        "The demo workspace journals host window changes for restoration."
      ]
    ],
    tags: [
      "Private mesh",
      "Remote Link",
      "Hardware encoding",
      "Core Location"
    ],

    icon: '/project-homepage/viarc/app-icon.png',
    lead: 'A native client for private networking, encrypted desktop streaming, and host-backed iPhone location control.',
    overview: 'One app, independent network and remote sessions',
    intro: 'The network extension carries the private mesh. The remote controller has its own identity and admission, and the location interface delegates system changes to a paired host.',
    architecture: 'Private networking, desktop streaming and location',
    systems: [
      ['Private mesh', 'Apply device routes before reporting readiness', 'The packet extension exchanges IPv4 and IPv6 packets with an embedded Tailscale engine. Readiness requires the engine to be running and the effective routes, addresses, MTU and split DNS to be applied. Remote control separately admits the signed-in owner and leases access to selected devices through an app-contained private link.'],
      ['Remote control', 'Stream the desktop or adapt a window for a phone', 'The desktop stream uses Moonlight and Sunshine for encrypted media and input. The version shown in the project demo also implemented a Mac phone workspace. It moved the selected window onto a portrait virtual display sized to the phone, switched the Sunshine capture source, and waited for a fresh keyframe. A journal supported restoring host window placement when the session ended. The current checked-in controller opens the Desktop stream.'],
      ['Location', 'Keep the selected target on the host', 'The iPhone chooses a coordinate in MapKit and sends Set or Restore over pinned HTTPS. The iOS OTA host applies the intent through its existing paired developer session and retains it across reconnects until Restore. The app distinguishes a selected destination, a host acknowledgement, and a fresh Core Location observation. Bluetooth in the bundled remote client supports mouse input.'],
    ],
    philosophy: 'Keep network access, display sessions and device state independent',
    closing: 'Give each session its own lifecycle so disconnecting a stream does not change the mesh or the location intent.',
  },
  'ios-ota': {
    media: 'ios-ota',
    motives: [
      "A signed build on the Mac still needs proof of the version installed on the phone.",
      "A successful installation says little about a real tap, swipe or scroll.",
      "Process memory, CPU samples and device-wide frame events have different scopes and coverage."
    ],
    thesis: "Use one verified device session, then ask each device service for evidence specific to its operation.",
    diagramGuide: "Three inputs converge on the macOS bridge. Follow the solid requests to the paired phone and the dashed replies back to installation receipts, XCTest artifacts and diagnostic summaries.",
    notes: [
      [
        "One session owner",
        "A per-user daemon owns RemotePairing and serializes app lifecycle operations."
      ],
      [
        "Control evidence",
        "Signed XCTest methods generate per-case outcomes and can attach original PNG frames."
      ],
      [
        "Metric scope",
        "CPU and footprint are tied to a PID. FPS and network observations describe the device."
      ]
    ],
    specs: [
      [
        [
          "Admission",
          "An owner-only Unix socket accepts CLI requests for the configured device."
        ],
        [
          "Installation",
          "Stage the signed output and invoke InstallationProxy."
        ],
        [
          "Acceptance",
          "Read back the requested bundle identifier, version and build."
        ]
      ],
      [
        [
          "Selection",
          "Run individual methods, an installed test bundle or an Xcode-generated plan."
        ],
        [
          "Input ownership",
          "The native XCTest runner executes scoped taps, swipes and scrolls."
        ],
        [
          "Artifacts",
          "Collect case outcomes, original PNG attachments and JSON or JUnit reports."
        ]
      ],
      [
        [
          "Process observations",
          "Resolve the bundle to a running PID on the same Instruments connection."
        ],
        [
          "Device observations",
          "FPS and network events have device scope."
        ],
        [
          "Coverage",
          "Bounded JSON lines carry observations. The summary includes sample count, elapsed coverage and drops."
        ]
      ]
    ],
    highlights: [
      [
        "Device-side identity",
        "Readback distinguishes the installed build from the one requested."
      ],
      [
        "Scoped interaction",
        "A signed test run owns the gestures it executes."
      ],
      [
        "Warm-up handling",
        "An initial process observation can report memory before a usable CPU sample."
      ],
      [
        "Independent service lifetime",
        "Closing a sampling stream preserves the outer paired session."
      ]
    ],
    tags: [
      "RemotePairing",
      "InstallationProxy",
      "Native XCTest",
      "Instruments"
    ],

    lead: 'Install signed iOS builds, exercise real UI interactions, and collect live diagnostics through one paired macOS bridge.',
    overview: 'A persistent bridge for install, control and debugging',
    intro: 'Xcode builds and signs the app. A small Go daemon on the Mac owns the paired session and serializes operations against one configured iPhone. The CLI submits scoped requests through an owner-only local socket.',
    architecture: 'Three workflows through one verified device session',
    systems: [
      ['Remote installation', 'Check the identity the phone actually reports', 'The bridge validates the signed app bundle, stages it over the device file service, and invokes InstallationProxy. It reports success only after readback matches the requested bundle identifier, version and build. The daemon owns verified RemotePairing, the encrypted tunnel, and remote service discovery.'],
      ['Remote control', 'Run signed XCTest interactions on the paired phone', 'The controller runs selected methods, an installed test bundle, or an Xcode test plan. Signed UI tests exercise taps, swipes and scrolling. XCTest attachments and native Instruments screenshots capture the result. Test control is scoped to the signed run, with explicit completion and per-case outcomes.'],
      ['Live debugging', 'Inspect the running app or sample device metrics', 'The Instruments client resolves the bundle to a running process and streams CPU and physical memory observations for that PID. FPS and network observations have device scope. The collector records observed coverage and drops, and treats a missing sample as missing. Closing the diagnostic service leaves the paired connection available.'],
    ],
    philosophy: 'Verify each operation at the device boundary',
    closing: 'An install receipt proves installed identity, a test report records what ran, and a trace records what the device actually reported.',
  },
};
