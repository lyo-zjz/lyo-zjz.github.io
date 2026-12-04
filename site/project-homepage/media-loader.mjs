// A player only gets a src when it can play. All URLs are revisioned by the server.
const av1Capabilities = new Map();
function smoothAV1(width, height) {
  const size = width + 'x' + height;
  if (!av1Capabilities.has(size)) {
    const configuration = { type: 'file', video: {
      contentType: 'video/mp4; codecs="av01.0.08M.08"',
      width, height, framerate: 30, bitrate: 2000000,
    } };
    const supported = navigator.mediaCapabilities?.decodingInfo(configuration)
      .then(info => info.supported && info.smooth).catch(() => false) ?? Promise.resolve(false);
    av1Capabilities.set(size, supported);
  }
  return av1Capabilities.get(size);
}

export function mountLazyVideos(root = document) {
  const videos = [...root.querySelectorAll('video[data-src]')];
  if (!videos.length) return () => {};
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const reducedData = matchMedia('(prefers-reduced-data: reduce)');
  const visible = new Set();
  const failedAV1 = new WeakSet();
  let loaded = document.readyState === 'complete';

  const sequenceFor = new Map();
  for (const group of root.querySelectorAll('[data-video-sequence]')) {
    const members = [...group.querySelectorAll('video[data-src]')];
    const sequence = { members, active: members[0] };
    for (const member of members) sequenceFor.set(member, sequence);
  }

  function canPlay(video) {
    const sequence = sequenceFor.get(video);
    return visible.has(video) && !reduced.matches && (!sequence || (!document.hidden && sequence.active === video));
  }

  function advance({currentTarget: finished}) {
    const sequence = sequenceFor.get(finished);
    if (sequence.active !== finished) return;
    const next = sequence.members[(sequence.members.indexOf(finished) + 1) % sequence.members.length];
    sequence.active = next;
    if (next.readyState) next.currentTime = 0;
    sync(next);
  }

  function needsHD(video) {
    const connection = navigator.connection;
    if (reducedData.matches || connection?.saveData || ['slow-2g', '2g', '3g'].includes(connection?.effectiveType)) return false;
    const width = video.getBoundingClientRect().width;
    return width >= 960 || width * devicePixelRatio > video.width;
  }

  async function sync(video) {
    if (video.ended && !video.loop) return;
    if (!canPlay(video)) {
      video.pause();
      if (reduced.matches && video.readyState >= 1) video.currentTime = 0;
      return;
    }

    const { src: compact, hd, av1 } = video.dataset;
    if (hd && !loaded) return;
    let source = video.getAttribute('src');
    if (!hd && av1 && !source && !failedAV1.has(video)) {
      if (await smoothAV1(video.width, video.height)) source = av1;
    } else if (hd && (!source || source === compact) && needsHD(video)) {
      const useAV1 = !failedAV1.has(video) && await smoothAV1(1920, 1080);
      source = needsHD(video) ? (useAV1 ? av1 : hd) : video.getAttribute('src');
    }
    if (!canPlay(video) || (video.ended && !video.loop)) return;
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
    const affected = new Set();
    for (const { target, isIntersecting, intersectionRatio } of entries) {
      const sequence = sequenceFor.get(target);
      if (isIntersecting && (!sequence || intersectionRatio >= .5)) visible.add(target);
      else visible.delete(target);
      if (sequence) affected.add(sequence);
      else sync(target);
    }
    for (const sequence of affected) {
      if (!visible.has(sequence.active)) {
        const next = sequence.members.find(member => visible.has(member));
        if (next) {
          sequence.active = next;
          if (next.ended) next.currentTime = 0;
        }
      }
      for (const member of sequence.members) sync(member);
    }
  }
  const projects = new IntersectionObserver(update, { threshold: .01 });
  const scenes = new IntersectionObserver(update, { rootMargin: '-10% 0px', threshold: [0, .5] });
  const vision = new IntersectionObserver(update, { rootMargin: '250px 0px', threshold: .01 });
  const resize = new ResizeObserver(entries => {
    for (const { target } of entries) if (visible.has(target)) sync(target);
  });
  function onMediaError({ currentTarget: video }) {
    if (video.getAttribute('src') !== video.dataset.av1) return;
    failedAV1.add(video);
    video.removeAttribute('src');
    sync(video);
  }
  for (const video of videos) {
    if (sequenceFor.has(video)) video.addEventListener('ended', advance);
    if (video.dataset.av1) video.addEventListener('error', onMediaError);
    if (sequenceFor.has(video)) scenes.observe(video);
    else if (video.dataset.hd) {
      projects.observe(video);
      resize.observe(video);
    } else vision.observe(video);
  }
  function refresh() { for (const video of visible) sync(video); }
  function start() { loaded = true; refresh(); }
  if (!loaded) window.addEventListener('load', start, { once: true });
  reduced.addEventListener('change', refresh);
  if (sequenceFor.size) document.addEventListener('visibilitychange', refresh);
  return () => {
    window.removeEventListener('load', start);
    reduced.removeEventListener('change', refresh);
    document.removeEventListener('visibilitychange', refresh);
    projects.disconnect();
    scenes.disconnect();
    vision.disconnect();
    resize.disconnect();
    visible.clear();
    for (const video of videos) {
      video.removeEventListener('error', onMediaError);
      video.removeEventListener('ended', advance);
      video.pause();
    }
  };
}

if (document.currentScript === null && document.documentElement.dataset.lazyVideos !== 'manual') {
  mountLazyVideos();
}
