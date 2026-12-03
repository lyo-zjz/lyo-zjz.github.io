const root = '/project-homepage/student-archives/';
const captures = [
  { file: 'templates', title: 'Templates', alt: 'Windows template library with 18 learned layouts visible together.', caption: 'Eighteen learned layouts from the demo library.', width: 1080, height: 1980 },
  { file: 'study', title: 'Study', alt: 'The Windows Study view with known templates on the left and five unlearned candidates on the right.', caption: 'Five groups of unfamiliar pages. I can study a group or dismiss it.', width: 1160, height: 1320 },
  { file: 'classify', title: 'Classify', alt: 'Windows classification results listing each PDF, its destination, the candidate, margin and distance.', caption: 'Each page has a destination and a match score. I can send uncertain pages back for another pass.', width: 1160, height: 1320 },
];
const microfiche = { file: 'microfiche', title: 'Microfiche crop preview', alt: 'The original Windows crop tool shows the scanned film frame and a preview of the adjusted crop.', width: 1380, height: 850 };
const paperVideo = {
  compact: root + 'saved-paper-files.mp4', hd: root + 'saved-paper-files-1080p.mp4',
  av1: root + 'saved-paper-files-1080p-av1.mp4',
};
const paperPoster = root + 'recording.webp';
export const studentArchiveMediaPaths = [...captures, microfiche].map(capture => root + capture.file + '.webp')
  .concat(paperPoster, Object.values(paperVideo));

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
      <p class="editorial-thesis editorial-insight"><strong><span>Personal insight</span> I kept pushing for a local OCR model from Hugging Face. I wanted to run it on our own machines, keep student records in-house and see how well it handled forms it had never seen. The decision wasn’t mine, and we stayed with Document Intelligence. That’s where the project got stuck. With more than 300 layouts to maintain and a charge for every page, I still think local OCR was worth pursuing.</strong></p>
    </div>
  </section>`;
}
