// A player only gets a src when it can play. All URLs are revisioned by the server.
let av1Capability;
function smoothAV1() {
  if (!av1Capability) {
    const configuration = { type: 'file', video: {
      contentType: 'video/mp4; codecs="av01.0.08M.08"',
      width: 1920, height: 1080, framerate: 30, bitrate: 2000000,
    } };
    av1Capability = navigator.mediaCapabilities?.decodingInfo(configuration)
      .then(info => info.supported && info.smooth).catch(() => false) ?? Promise.resolve(false);
  }
  return av1Capability;
}

export function mountLazyVideos(root = document) {
  const videos = [...root.querySelectorAll('video[data-src]')];
  if (!videos.length) return () => {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = matchMedia('(prefers-reduced-data: reduce)');
  const visible = new Set();
  let loaded = document.readyState === 'complete';

  function needsHD(video) {
    const connection = navigator.connection;
    if (reducedData.matches || connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType)) return false;
    const width = video.getBoundingClientRect().width;
    return width >= 960 || width * devicePixelRatio > video.width;
  }

  async function sync(video) {
    if (video.ended && !video.loop) return;
    if (!visible.has(video) || reduced.matches) {
      video.pause();
      if (reduced.matches && video.readyState >= 1) video.currentTime = 0;
      return;
    }

    const { src: compact, hd, av1 } = video.dataset;
    if (hd && !loaded) return;
    let source = video.getAttribute('src');
    if (hd && (!source || source === compact) && needsHD(video)) {
      const useAV1 = await smoothAV1();
      if (!visible.has(video) || reduced.matches || (video.ended && !video.loop)) return;
      source = needsHD(video) ? (useAV1 ? av1 : hd) : video.getAttribute('src');
    }
    source ||= compact;
    if (source !== video.getAttribute('src')) {
      const resumeAt = video.currentTime;
      if (resumeAt > 0) {
        video.addEventListener('loadedmetadata', () => {
          if (!reduced.matches && Number.isFinite(video.duration)) video.currentTime = resumeAt % video.duration;
        }, { once: true });
      }
      video.src = source;
    }
    if (video.paused) video.play().catch(() => {});
  }

  function update(entries) {
    for (const { target, isIntersecting } of entries) {
      if (isIntersecting) visible.add(target);
      else visible.delete(target);
      sync(target);
    }
  }
  const projects = new IntersectionObserver(update, { threshold: .01 });
  const vision = new IntersectionObserver(update, { rootMargin: '250px 0px', threshold: .01 });
  const resize = new ResizeObserver(entries => {
    for (const { target } of entries) if (visible.has(target)) sync(target);
  });
  for (const video of videos) {
    if (video.dataset.hd) {
      projects.observe(video);
      resize.observe(video);
    } else vision.observe(video);
  }
  function refresh() { for (const video of visible) sync(video); }
  function start() { loaded = true; refresh(); }
  if (!loaded) window.addEventListener('load', start, { once: true });
  reduced.addEventListener('change', refresh);
  return () => {
    window.removeEventListener('load', start);
    reduced.removeEventListener('change', refresh);
    projects.disconnect();
    vision.disconnect();
    resize.disconnect();
    visible.clear();
    videos.forEach(video => video.pause());
  };
}

if (document.currentScript === null && document.documentElement.dataset.lazyVideos !== 'manual') {
  mountLazyVideos();
}
