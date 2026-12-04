import '/project-homepage/editorial-detail.mjs?ui=fdd5ca84f5577cb6e9d8';

// Scrub the editorial camera with the real playhead, including after an offscreen pause or seek.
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
  const motion = matchMedia('(prefers-reduced-motion: reduce)');
  function follow() {
    camera.currentTime = !motion.matches && video.duration ? 1000 * video.currentTime / video.duration : 0;
  }
  let frame;
  function track() {
    follow();
    if (!video.paused && !video.ended && frame === undefined) {
      frame = video.requestVideoFrameCallback?.(() => { frame = undefined; track(); });
    }
  }
  video.addEventListener('playing', track);
  video.addEventListener('pause', () => {
    if (frame !== undefined) video.cancelVideoFrameCallback(frame);
    frame = undefined;
    follow();
  });
  video.addEventListener('timeupdate', follow);
  video.addEventListener('seeked', follow);
  motion.addEventListener('change', follow);
}
