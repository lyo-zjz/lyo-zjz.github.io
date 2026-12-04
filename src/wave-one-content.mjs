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

    lead: 'Turning four decades of student records into structured data for transcripts and an archive portal.',
    overview: 'Three formats across four decades',
    intro: 'I decoded Black Hole records directly and preprocessed the two scanned collections for OCR. Since the data platform and portal both ran on Power Platform, I used Power Automate to send classified scans to Document Intelligence and deliver the extracted records to the portal.',
    closing: 'Some decisions on this project rested with senior leadership, and I don’t think the overall workflow was ideal. I did my best to carry out the tasks they set for me, and I still see a lot of room to improve the process. One of my strengths is finding the most effective workflow in a real production environment. I write targeted fixes for specific cases so I can automate as much of the work as possible. My ultimate goal is to improve efficiency, and I’m always looking for the right balance between cost, speed, and quality.',
  },
  viarc: {
    media: 'viarc',
    motives: [
      "I could find an app for each of these jobs, but none that brought all four together. I reach for them in the same situations. On my phone, switching apps breaks my focus just when I need to pay attention to the work.",
      "Nodus already lets me run tasks across my machines. Remote screen control is my backup. If a task gets stuck and I can’t fix it through Nodus, I can open a terminal on the remote machine from my iPhone and fix it by hand.",
      "Few of the iOS remote-control apps I tried felt designed for a phone, and some required a paid plan. I wanted a free option I could host myself, with a desktop window I could comfortably read and control on a small screen."
    ],
    thesis: "I also wanted to decide which devices could join. Viarc uses Headscale to coordinate connections between enrolled remote devices. The Tailnet tab gives me access to the official Tailscale network.",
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
    icon: '/project-homepage/viarc/app-icon.png',
    lead: 'A native client for private networking, encrypted desktop streaming, and host-backed iPhone location control.',
    overview: 'One app for my private network, VPS proxy, remote control, and location',
    intro: 'The network extension carries the private mesh. The remote controller has its own identity and admission, and the location interface delegates system changes to a paired host.',
    architecture: 'Private networking, desktop streaming and location',
    closing: 'I see a lot of overlap in when I use a private network, a VPS, remote control, and virtual location. I couldn’t find a single app that brought all four together. The functions were scattered across different apps, and I wanted to build one that combined them. My projects fit together, too. Viarc’s remote control is my backup for Nodus. Together, my projects form a complete system, and Viarc is the network foundation for all of them.',
  },
  'ios-ota': {
    media: 'ios-ota',
    diagramHeight: 940,
    remoteControlDemos: [
      { file: 'instagram-remote-control', width: 1100, height: 2390, label: 'App Store', caption: 'A signed test searches for Instagram, confirms the cellular download and waits for Open.' },
      { file: 'calculator', width: 1100, height: 2390, label: 'Calculator', caption: 'An operator opens Calculator from Control Center and chooses each key from the latest screen to calculate a cone’s volume.' },
    ],
    motives: [
      'A phone on cellular still needs to receive development builds. The Mac needs to know which build the phone installed.',
      'A prerecorded test can repeat a known path. Exploring an unfamiliar screen requires seeing the result before choosing another gesture.',
      'A screenshot can confirm a UI change. Diagnosing a slow app also requires samples from the right process or device service.',
    ],
    thesis: 'Keep one paired connection and use the iPhone itself to verify each outcome.',
    lead: 'Install signed builds, operate a real iPhone one screen at a time, and bring device evidence back to the Mac over a paired connection.',
    overview: 'Keep a roaming iPhone within reach of its build host',
    architecture: 'One paired bridge, four paths through the device',
    diagramGuide: 'The paired Mac starts installation, XCTest and Instruments services. Follow the screen and gesture loop in Remote Control or the selected recording back to the Mac.',
    notes: [
      ['Pair once', 'The Mac owns the authenticated RemotePairing tunnel over Tailscale. Local clients share its owner-only socket.'],
      ['Observe, then act', 'The bridge starts a signed runner. In the interactive experiment, full-screen PNGs and individual commands pass between the runner and the operator during that session.'],
      ['Bring evidence back', 'InstallationProxy returns installed identity. A separate signed tool uses the system Photos picker to export one selected recording as an XCTest attachment.'],
    ],
    systems: [
      ['Remote installation', 'Verify the build on the phone', 'The bridge stages a signed app with AFC, installs it through InstallationProxy and reads back the bundle ID, version and build.'],
      ['Remote control', 'Choose the next gesture from the current screen', 'The first recording follows a scripted download. In the second, the operator sees the current iPhone screen and chooses each action during the same signed session.'],
      ['Live debugging', 'Measure the process and the device separately', 'Instruments reports process CPU and memory by PID. Frame and network events describe the whole device.'],
    ],
    specs: [
      [['Transport', 'The paired Mac reaches the iPhone over Tailscale, including on cellular.'], ['Install', 'Validate and stage the signed bundle, then invoke InstallationProxy.'], ['Readback', 'Match the installed identifier, version and build against the requested bundle.']],
      [['Observe', 'A generic signed runner returns the whole screen as a PNG.'], ['Act', 'The operator chooses one input at runtime. The runner uses the current app or SpringBoard as its coordinate reference, then returns a fresh observation.'], ['Export', 'Select the native MOV using the system Photos picker and return it to the Mac through a signed XCTest attachment.']],
      [['Process scope', 'Resolve the running app to a PID to sample its CPU and physical memory.'], ['Device scope', 'Frame and network events cover the device.'], ['Coverage', 'A bounded trace reports observed samples, elapsed coverage and dropped events.']],
    ],
    highlights: [
      ['Identity after install', 'The receipt identifies the build the phone actually installed.'],
      ['Visible control outcomes', 'Fresh screen captures show what each gesture changed during an interactive session.'],
      ['Process attribution', 'Memory and CPU samples belong to the selected process. System-wide counters retain their device scope.'],
      ['Recording return', 'The iPhone’s native screen recording can be selected on the device and inspected on the Mac at its original resolution.'],
    ],
    closing: 'An install receipt proves installed identity, a test report records what ran, and a trace records what the device actually reported.',
  },
};
