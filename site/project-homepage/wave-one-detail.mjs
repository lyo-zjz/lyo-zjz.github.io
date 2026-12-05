import '/project-homepage/editorial-detail.mjs?ui=c6ea49f4a51746f19122';

// Follow the real playhead, including pauses, seeks, and the return to the poster.
function followPlayback(video, render) {
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  const update = () => render(motion.matches ? 0 : video.currentTime);
  let frame;
  function track() {
    update();
    if (!video.paused && !video.ended && frame === undefined) {
      frame = video.requestVideoFrameCallback?.(() => { frame = undefined; track(); });
    }
  }
  video.addEventListener('playing', track);
  video.addEventListener('pause', () => {
    if (frame !== undefined) video.cancelVideoFrameCallback(frame);
    frame = undefined;
    update();
  });
  video.addEventListener('timeupdate', update);
  video.addEventListener('seeked', update);
  motion.addEventListener('change', update);
  update();
}

for (const video of document.querySelectorAll('video[data-calculator-camera]')) {
  const camera = video.closest('.phone-demo').animate([
    { transform: 'scale(1)', offset: 0 },
    { transform: 'scale(1)', offset: .10 },
    { transform: 'translateY(-3%) scale(1.14)', offset: .36 },
    { transform: 'translateY(-6%) scale(1.20)', offset: .66 },
    { transform: 'translateY(4%) scale(1.17)', offset: .89 },
    { transform: 'translateY(4%) scale(1.17)', offset: 1 },
  ], { duration: 1000, fill: 'both', easing: 'ease-in-out' });
  camera.pause();
  followPlayback(video, time => { camera.currentTime = video.duration ? 1000 * time / video.duration : 0; });
}

// Time, horizontal focus and required visible width in original film coordinates.
// The installation icon moves right, the SDK menu pans, and Viarc rotates to landscape.
const shots = {
  'ios-ota': [[0,.5,.22],[1.55,.5,.22],[2.9,.68,.25],[7.85,.68,.25],[9.45,.5,.22]],
  'swiftui-ios': [[0,.465,.30],[1.75,.45,.30],[3.33,.48,.30],[5.3,.5,.22],[12.3,.5,.22],[14.5,.465,.30]],
  'viarc': [[0,.5,.22],[6.4,.5,.25],[7.65,.5,.61],[9.65,.5,.61],[10.6,.5,.61],[11.85,.5,.25],[18.2,.5,.22]],
};
for (const stage of document.querySelectorAll('[data-handset-film]')) {
  const cues = shots[stage.dataset.handsetFilm];
  const video = stage.querySelector('video');
  followPlayback(video, time => {
    const next = cues.findIndex(cue => cue[0] > time);
    const end = next < 0 ? cues.at(-1) : cues[next];
    const start = next <= 0 ? end : cues[next - 1];
    const u = end === start ? 0 : (time - start[0]) / (end[0] - start[0]);
    const mix = u * u * (3 - 2 * u);
    video.style.setProperty('--shot-x', start[1] + (end[1] - start[1]) * mix);
    video.style.setProperty('--shot-span', start[2] + (end[2] - start[2]) * mix);
  });
}
