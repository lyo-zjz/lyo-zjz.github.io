const root = '/project-homepage/student-archives/';
const captures = [
  { file: 'templates', title: 'Templates', alt: 'Full Windows application window on Template, with two rows of five forms and a third row partially visible.', caption: 'The scrollable library holds the layouts I’ve already studied.', width: 1486, height: 1340 },
  { file: 'study', title: 'Study', alt: 'Full Windows Study window with learned templates on the left and suggested page groups on the right.', caption: 'Five groups of unfamiliar pages. I can study a group or dismiss it.', width: 1486, height: 1072 },
  { file: 'classify', title: 'Classify', alt: 'Full Windows Classify window with its navigation, destination folders, match margins and distances.', caption: 'Each page has a destination and a match score. I can send uncertain pages back for another pass.', width: 1486, height: 1072 },
];
const microfiche = { file: 'microfiche', title: 'Microfiche · Overlap', alt: 'Full Windows Microfiche window on the Overlap tab. The source and results are empty and progress is at zero.', width: 1386, height: 932 };
const paperVideo = {
  compact: root + 'saved-paper-files.mp4', hd: root + 'saved-paper-files-1080p.mp4',
  av1: root + 'saved-paper-files-1080p-av1.mp4',
};
const paperPoster = root + 'recording.webp';
const classifierDiagram = '/project-homepage/project-paper-classifier-architecture.svg';
export const studentArchiveMediaPaths = [...captures, microfiche].map(capture => root + capture.file + '.webp')
  .concat(paperPoster, Object.values(paperVideo), classifierDiagram);

function screenshot({ file, title, alt, width, height }) {
  const src = root + file + '.webp';
  return `<button class="archives-shot" type="button" aria-haspopup="dialog" aria-label="Enlarge ${title}" data-lightbox-src="${src}" data-lightbox-title="${title}">
    <img src="${src}" loading="lazy" decoding="async" width="${width}" height="${height}" alt="${alt}">
  </button>`;
}

function recording(sources, poster, label, loop) {
  return `<div class="wave-one-demo"><video data-src="${sources.compact}" data-hd="${sources.hd}" data-av1="${sources.av1}"
    poster="${poster}" width="1280" height="720" muted${loop ? ' loop' : ''} playsinline preload="none" aria-label="${label}"></video></div>`;
}

export function renderStudentArchiveSystems(project, video) {
  return `<section class="editorial-section editorial-surface editorial-band-tinted" aria-labelledby="system-0">
    <div class="archives-spread archives-split">
      <div class="archives-copy">
        <p class="editorial-eyebrow">01 · Systems</p><h2 class="editorial-section-title" id="system-0">Black Hole</h2>
        <ul class="editorial-bullets">
          <li><strong>Birth dates.</strong> Day, month and year changed places. I used each school’s layout to read the date consistently.</li>
          <li><strong>Spaces and zeros.</strong> Extra spaces shifted fields, and stray zeros obscured grades. I corrected each pattern in the parser.</li>
          <li><strong>Course codes.</strong> Four-digit codes sometimes appeared in the wrong field. I handled known patterns and flagged the rest for manual review.</li>
        </ul>
        <p class="editorial-thesis editorial-insight"><strong><span>Personal insight</span> My department originally needed only Word transcripts for student records requests. I also created a CSV for each school so other teams could reuse the data. The Power Platform Integration lately imported those files without reprocessing.</strong></p>
      </div>
      ${recording(video, project.previewVideo.poster, project.systemsVideo.label, project.systemsVideo.loop)}
    </div>
  </section>
  <section class="editorial-section editorial-surface" aria-labelledby="system-1">
    <div class="archives-spread archives-split archives-reverse">
      <div class="archives-copy">
        <p class="editorial-eyebrow">02 · Microfiche</p><h2 class="editorial-section-title" id="system-1">Find the overlaps before OCR</h2>
        <ul class="editorial-bullets">
          <li><strong>Detect.</strong> Measure the image inside the dark borders. Flag scans wider than 1.03 times the batch baseline.</li>
          <li><strong>Isolate.</strong> Pull flagged pages into a separate batch and keep their original page numbers.</li>
          <li><strong>Crop.</strong> Adjust the crop in the preview and check that no grades were cut off before sending the batch to OCR.</li>
        </ul>
      </div>
      ${screenshot(microfiche)}
    </div>
  </section>
  <section class="editorial-section editorial-surface editorial-band-tinted" aria-labelledby="system-2">
    <div class="archives-spread archives-paper">
      <header><p class="editorial-eyebrow">03 · Systems</p><h2 class="editorial-section-title" id="system-2">Saved Paper Files</h2>
        <p class="editorial-section-desc">Even one school used several forms. I split each file into pages and matched them against known layouts. When the script found five similar unfamiliar pages, it put them in Study for me to review.</p>
      </header>
      <div class="archives-gallery">${captures.map(capture => `<figure>${screenshot(capture)}
        <figcaption><strong>${capture.title}</strong> ${capture.caption}</figcaption></figure>`).join('')}</div>
      ${recording(paperVideo, paperPoster, 'Saved Paper Files template study and classification on Windows', true)}
      <div class="archives-algorithm" aria-labelledby="classifier-title">
        <h3 class="editorial-section-title" id="classifier-title">How the classifier recognizes a form</h3>
        <p class="editorial-section-desc">Handwriting changes from student to student. The printed lines, columns and boxes tell me which form I’m looking at. The classifier measures that layout before OCR reads a word.</p>
        <div class="editorial-arch-stage" role="region" aria-label="Scrollable classifier diagram" data-lenis-prevent>
          <button class="editorial-diagram-trigger editorial-arch-trigger" type="button" data-lightbox-src="${classifierDiagram}" data-lightbox-title="Saved Paper Files classification algorithm" aria-haspopup="dialog" aria-label="Enlarge the classification algorithm">
            <img src="${classifierDiagram}" alt="A page fingerprint is compared with learned examples. The match margin determines filing. Groups of unfamiliar pages can return to the library after human study." width="2120" height="648" decoding="async">
          </button>
        </div>
        <details><summary>Build the page fingerprint</summary>
          <p>Classify streams the folder in batches of 64. It reads the first page of each split PDF, keeps its proportions and centers it on a white 192 × 272 canvas. A 32 × 45 grid records average ink density and a thresholded ink mask. A 24 × 34 grid records edges. Row and column profiles capture where headings, rules and tables sit.</p>
          <p>Eight measurements describe the page and its largest embedded image, the ink’s center, its bounding box and its density. The classifier repeats those measurements 36 times to give them weight. It mean-centers the resulting 4,230 values and scales the vector to unit length.</p>
        </details>
        <details><summary>Rank the matches and file the page</summary>
          <p>Each template gets the distance of its closest studied example. With normalized vectors, cosine distance is one minus their dot product, floored at zero. The classifier ranks templates by increasing distance and breaks ties by name. Its margin is the runner-up distance divided by the best distance, with a floor of 0.000001 on the denominator.</p>
          <p>A margin of 1.30 or above is high confidence. From 1.15 up to 1.30, the match is medium confidence. Both go to the named template folder. A closer contest goes to the best candidate’s low-confidence folder. A page without a usable candidate goes to unknown. The app requires a template library to start. With just one eligible template, the runner-up distance is infinite.</p>
          <p>After moving the PDF, the app appends a CSV receipt with its filename, accepted template, nearest candidate, confidence band and score, margin and both distances. The score is one minus the best-to-runner-up distance ratio, bounded between zero and one.</p>
        </details>
        <details><summary>Discover unfamiliar forms and rescan</summary>
          <p>A rejected page also enters discovery if its nearest known example is at least 0.06 away. It joins an existing Study candidate first, then a pending group, if any member is within 0.06. Otherwise it starts a new group. Five similar pages make a group visible in Study.</p>
          <p>For larger groups, the script chooses five examples. It starts near the group center, adds the pages farthest from those already chosen, then refines the representatives using medoids. I can name a new template, add examples to one I know or dismiss the group. Return Low Confidence puts uncertain pages back in the source folder for another pass.</p>
        </details>
      </div>
      <p class="editorial-thesis editorial-insight"><strong><span>Personal insight</span> I wanted to use an open-source OCR model from Hugging Face. Running it locally would keep confidential student records on our machines and save a Document Intelligence charge on every page. I could have grouped the forms broadly and let OCR read them. When that proposal wasn’t adopted, I wrote a rule-based classifier that compares ink patterns and edges. Each example I added took more memory, and when two forms differed by only a few boxes, their scores could get close enough to need a second look.</strong></p>
    </div>
  </section>`;
}
