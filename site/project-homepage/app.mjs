import Lenis from '/project-homepage/lenis.mjs?ui=670d323b81723abcae6d';
import { nativeRim } from '/project-homepage/glasswork/refract.mjs?ui=670d323b81723abcae6d';
import { mountTopBar } from '/project-homepage/top-bar.mjs?ui=670d323b81723abcae6d';
import '/project-homepage/media-loader.mjs?ui=670d323b81723abcae6d';
import '/project-homepage/project-viewer.mjs?ui=670d323b81723abcae6d';

const opening = document.querySelector('.opening');
const aboutLetters = document.querySelector('#about-letters');
const indexPanel = document.querySelector('.index-panel');
const junzeLetters = document.querySelector('#junze-letters');
const visionIntro = document.querySelector('.vision-intro');
const visionMasthead = visionIntro.querySelector('.vision-masthead');
const visionParagraph = visionIntro.querySelector('.vision-macro');
const projectTrack = document.querySelector('.projects-featured');
const projectList = projectTrack.querySelector('.project-list');
const projectRows = [...projectList.children];
const projectStack = projectList.parentElement;
const storySection = document.querySelector('.story');
const storyRunway = storySection.querySelector('.story-runway');
const storyTrack = storySection.querySelector('.story-track');
const storyParallax = storySection.querySelector('.story-parallax');
const storySpineFill = storySection.querySelector('.story-spine-fill');
const storyActLabel = storySection.querySelector('.story-act-pill');
const storyNodes = [...storyTrack.children];
const storyHorizontal = matchMedia('(width >= 1024px) and (height >= 620px) and (prefers-reduced-motion: no-preference)');
const topBar = document.querySelector('.top-bar');
const updateTopBar = mountTopBar(topBar, schedule, nativeRim);
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');

let wheelScroll;
let frame = 0;
let projectTop = NaN;
let projectProgress = -1;
let storyProgress = -1;
let storyActiveIndex = 0;
let storyMaxX = 0;
let storyMaxParallax = 0;
let storyRunwayTravel = 1;
let storyNodeOffsets = [];
let aboutTravel = 1;
let visionStart = 0;
let visionTravel = 1;
let visionExit = 0;
let previousSplit;
let previousJunzeSplit;
let previousSlide;

const projectEntrance = new IntersectionObserver(([entry]) => {
  if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
    projectTrack.classList.add('project-line-visible');
    projectEntrance.disconnect();
  }
}, { rootMargin: '0px 0px -10% 0px' });
projectEntrance.observe(projectTrack);

const clamp = value => Math.max(0, Math.min(1, value));

function easeFold(value) {
  const t = clamp(value);
  return t * t * (3 - 2 * t);
}

// Pin each mobile row after its full preview and paragraph have scrolled past its title.
const mobileProjects = matchMedia('(width < 1024px) and (prefers-reduced-motion: no-preference)');
const mobileTitles = projectRows.map(row => row.querySelector('.project-name'));
let mobileRanges = [];
function sizeMobilePins() {
  if (!mobileProjects.matches) return;
  const sizes = projectRows.map((row, i) => [row.getBoundingClientRect().height, mobileTitles[i].getBoundingClientRect().height]);
  let titlesBefore = 0;
  let start = 0;
  mobileRanges = sizes.map(([rowHeight, titleHeight], i) => {
    const style = projectRows[i].style;
    style.setProperty('--mobile-titles-before', titlesBefore + 'px');
    titlesBefore += titleHeight;
    style.setProperty('--mobile-row-pin', (titlesBefore - rowHeight) + 'px');
    style.setProperty('--mobile-layer', projectRows.length - i);
    const length = rowHeight - titleHeight;
    const range = {start, length};
    start += length;
    return range;
  });
  schedule();
}
const mobileSizes = new ResizeObserver(sizeMobilePins);
function observeMobileProjects() {
  mobileSizes.disconnect();
  if (mobileProjects.matches) {
    for (const element of [...projectRows, ...mobileTitles]) mobileSizes.observe(element);
    sizeMobilePins();
  } else {
    mobileRanges = [];
    for (const row of projectRows) row.style.removeProperty('--mobile-crop');
  }
}
mobileProjects.addEventListener('change', observeMobileProjects);
observeMobileProjects();

function renderProjects() {
  if (mobileRanges.length) {
    const travel = topBar.getBoundingClientRect().bottom - projectList.getBoundingClientRect().top;
    const last = mobileRanges.at(-1);
    const release = Math.max(-innerHeight, Math.min(0, last.start + last.length - travel));
    projectList.style.setProperty('--mobile-release', release + 'px');
    mobileRanges.forEach(({start, length}, i) => {
      const crop = Math.min(length, Math.max(0, travel - start));
      projectRows[i].style.setProperty('--mobile-crop', crop + 'px');
    });
    return;
  }
  if (!Number.isFinite(projectTop)) return;
  const travel = (projectTop - projectTrack.getBoundingClientRect().top) / innerHeight;
  const progress = Math.min(projectRows.length, Math.max(0, travel));
  if (progress === projectProgress) return;
  projectProgress = progress;
  const phases = projectRows.map((_, index) => {
    const readingInterval = index === 0 ? 0 : 0.2;
    return (progress - index - readingInterval) / (1 - readingInterval);
  });
  const pairing = phases.at(-1);
  // Move into separate columns before raising the right cells alongside the left.
  projectStack.style.setProperty('--dock', easeFold(pairing / .45));
  projectStack.style.setProperty('--lift', easeFold((pairing - .45) / .35));
  projectStack.style.setProperty('--grow', easeFold((pairing - .65) / .35));
  projectStack.style.setProperty('--preview-return', easeFold((pairing - .825) / .175));
  for (const [index, project] of projectRows.entries()) {
    project.style.setProperty('--fold', easeFold(phases[index]));
    project.style.setProperty('--copy-fold', clamp(phases[index]));
  }
}

function renderHeadings() {
  const aboutProgress = clamp(scrollY / aboutTravel);
  const split = .786 - (.786 - .382) * aboutProgress;
  // In this band the seam is at .72em. The glyphs extend .71em above the baseline.
  if (split !== previousSplit) {
    aboutLetters.setAttribute('y', (1.43 - .72 * split) + 'em');
    previousSplit = split;
  }

  if (junzeLetters && indexPanel) {
    const rect = indexPanel.getBoundingClientRect();
    const indexProgress = clamp((innerHeight - rect.top) / Math.max(1, rect.height));
    const junzeSplit = .786 - (.786 - .52) * indexProgress;
    // Seam sits at 62% of the 0.9936em stencil box (0.616em); cap height is 0.71em.
    if (junzeSplit !== previousJunzeSplit) {
      junzeLetters.setAttribute('y', (1.326 - .71 * junzeSplit).toFixed(4) + 'em');
      previousJunzeSplit = junzeSplit;
    }
  }

  const travel = Math.min(visionTravel, Math.max(0, scrollY - visionStart));
  if (travel !== previousSlide) {
    // Counter the document’s upward travel while sliding past the left edge.
    visionMasthead.style.transform = `translate3d(${-visionExit * travel / visionTravel}px, ${travel}px, 0)`;
    previousSlide = travel;
  }
}

function renderStory() {
  if (!storyHorizontal.matches || !storyMaxX) return;
  const progress = clamp(-storyRunway.getBoundingClientRect().top / storyRunwayTravel);
  if (progress === storyProgress) return;
  storyProgress = progress;
  const tx = -progress * storyMaxX;
  storyTrack.style.transform = `translate3d(${tx}px, 0, 0)`;
  storyParallax.style.transform = `translate3d(${-progress * storyMaxParallax * 0.48}px, 0, 0)`;
  storySpineFill.style.width = `${progress * 100}%`;

  const center = innerWidth / 2;
  const fadeRadius = innerWidth * 0.62;
  let active = 0;
  let best = Infinity;
  for (let i = 0; i < storyNodes.length; i++) {
    const dist = Math.abs(storyNodeOffsets[i] + tx - center);
    if (dist < best) { best = dist; active = i; }
    storyNodes[i].style.opacity = Math.max(0.28, 1 - dist / fadeRadius).toFixed(3);
  }
  if (active !== storyActiveIndex) {
    storyNodes[storyActiveIndex]?.classList.remove('is-active');
    storyActiveIndex = active;
    storyNodes[active]?.classList.add('is-active');
    storyActLabel.textContent = storyNodes[active].dataset.act;
  }
}

function jumpStory(index) {
  const clamped = Math.max(0, Math.min(storyNodes.length - 1, index));
  if (!storyHorizontal.matches || !storyMaxX) {
    storyNodes[clamped]?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth', block: 'center' });
    return;
  }
  const runwayTop = storyRunway.getBoundingClientRect().top + scrollY;
  const targetProgress = clamp((storyNodeOffsets[clamped] - innerWidth / 2) / storyMaxX);
  cancelWheelMotion();
  scrollTo({ top: Math.round(runwayTop + targetProgress * storyRunwayTravel), behavior: 'smooth' });
}

function render() {
  frame = 0;
  wheelScroll?.raf(performance.now());
  if (!reducedMotion.matches) renderHeadings();
  renderProjects();
  renderStory();
  updateTopBar();
  if (wheelScroll?.isScrolling === 'smooth') schedule();
}

function schedule() {
  if (!frame) frame = requestAnimationFrame(render);
}

function layout() {
  const barBottom = topBar.getBoundingClientRect().bottom;
  aboutTravel = Math.max(1, opening.offsetHeight - barBottom);
  const inset = getComputedStyle(opening.querySelector('.opening-copy')).paddingLeft;
  aboutLetters.setAttribute('x', inset);
  junzeLetters?.setAttribute('x', inset);
  visionStart = visionIntro.getBoundingClientRect().top + scrollY;
  visionTravel = Math.max(1, visionParagraph.offsetTop - parseFloat(getComputedStyle(visionIntro).paddingTop) - visionMasthead.offsetHeight);
  visionExit = visionIntro.getBoundingClientRect().left + visionMasthead.offsetLeft + visionMasthead.offsetWidth + 1;
  previousSlide = undefined;
  if (reducedMotion.matches) {
    previousSplit = undefined;
    previousJunzeSplit = undefined;
    aboutLetters.setAttribute('y', '.86408em');
    junzeLetters?.setAttribute('y', '.957em');
    visionMasthead.style.removeProperty('transform');
  }
  projectTop = parseFloat(getComputedStyle(projectStack).top);
  storyProgress = -1;
  if (storyHorizontal.matches) {
    storyRunwayTravel = Math.max(1, storyRunway.offsetHeight - innerHeight);
    storyMaxX = Math.max(0, storyTrack.scrollWidth - innerWidth);
    storyMaxParallax = Math.max(0, storyParallax.scrollWidth - innerWidth);
    storyNodeOffsets = storyNodes.map(node => node.offsetLeft + 24);
    storyNodes[storyActiveIndex]?.classList.add('is-active');
  } else {
    storyMaxX = 0;
    storyMaxParallax = 0;
    storyNodeOffsets = [];
    storyTrack.style.removeProperty('transform');
    storyParallax.style.removeProperty('transform');
    storySpineFill.style.removeProperty('width');
    for (const node of storyNodes) {
      node.style.removeProperty('opacity');
      node.classList.remove('is-active');
    }
  }
  schedule();
}

function configureScrolling() {
  wheelScroll?.destroy();
  wheelScroll = reducedMotion.matches ? null : new Lenis();
  wheelScroll?.on('virtual-scroll', ({ event }) => {
    if (event.type !== 'wheel' || event.ctrlKey) return;
    // Start the damping clock at the input, including after an idle period.
    if (wheelScroll.isScrolling !== 'smooth') wheelScroll.raf(performance.now());
    schedule();
  });
  layout();
}

function cancelWheelMotion() {
  if (wheelScroll?.isScrolling !== 'smooth') return;
  wheelScroll.stop();
  wheelScroll.start();
}

topBar.addEventListener('click', cancelWheelMotion);
addEventListener('keydown', event => {
  if (['ArrowUp', 'ArrowDown', 'PageUp', 'PageDown', 'Home', 'End', ' '].includes(event.key)) cancelWheelMotion();
  if (storyHorizontal.matches && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
    const tag = document.activeElement?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const rect = storyRunway.getBoundingClientRect();
    if (rect.top <= 4 && rect.bottom >= innerHeight - 4) {
      event.preventDefault();
      jumpStory(storyActiveIndex + (event.key === 'ArrowRight' ? 1 : -1));
    }
  }
});
addEventListener('popstate', cancelWheelMotion);
addEventListener('hashchange', cancelWheelMotion);
addEventListener('pagehide', cancelWheelMotion);
addEventListener('scroll', schedule, { passive: true });
addEventListener('resize', layout, { passive: true });
addEventListener('pageshow', () => {
  wheelScroll?.resize();
  layout();
});
const pageSize = new ResizeObserver(layout);
pageSize.observe(document.querySelector('main'));
pageSize.observe(visionIntro);
storyHorizontal.addEventListener('change', layout);
reducedMotion.addEventListener('change', configureScrolling);
configureScrolling();
await document.fonts.ready;
layout();
