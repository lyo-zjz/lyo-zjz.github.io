// Hydrate and play looping demo videos only as they approach the viewport,
// keeping initial page load at 0 bytes of MP4 transfer regardless of demo count.
export function mountLazyVideos(root = document) {
  const videos = [...root.querySelectorAll('video[data-src]')];
  if (!videos.length) return () => {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const visible = new WeakSet();

  const sync = (video) => {
    if (reduced.matches) {
      video.pause();
      if (video.readyState >= 1) video.currentTime = 0;
      return;
    }
    if (visible.has(video)) {
      if (!video.getAttribute('src') && video.dataset.src) {
        video.src = video.dataset.src;
      }
      video.play().catch(() => {});
    } else if (video.getAttribute('src')) {
      video.pause();
    }
  };

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) visible.add(entry.target);
        else visible.delete(entry.target);
        sync(entry.target);
      }
    },
    { rootMargin: '250px 0px', threshold: 0.01 }
  );

  for (const video of videos) observer.observe(video);
  const onMotionChange = () => videos.forEach(sync);
  reduced.addEventListener('change', onMotionChange);
  return () => {
    observer.disconnect();
    reduced.removeEventListener('change', onMotionChange);
  };
}

if (document.currentScript === null && document.documentElement.dataset.lazyVideos !== 'manual') {
  mountLazyVideos();
}
