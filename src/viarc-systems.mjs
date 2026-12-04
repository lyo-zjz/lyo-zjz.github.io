import { recording } from './editorial-recording.mjs';

const screens = [
  {
    src: '/project-homepage/viarc/private-mesh.webp',
    alt: 'Private mesh switched on, with five connected devices in the device list',
    caption: 'Turn on the mesh to connect your devices to one private network.',
  },
  {
    src: '/project-homepage/viarc/device-details.webp',
    alt: 'iPhone device details showing the system version, CPU cores, memory, and storage',
    caption: 'Manage device access and inspect each device’s system and hardware details.',
  },
];

export const viarcMediaPaths = screens.map(screen => screen.src);

export function renderViarcSystems(project, video) {
  return `<section id="private-mesh" class="editorial-section editorial-band-tinted editorial-surface" aria-labelledby="system-0">
    <div class="editorial-container">
      <div class="editorial-section-header">
        <div><p class="editorial-eyebrow">01</p><h2 class="editorial-section-title" id="system-0">Private Mesh</h2></div>
      </div>
      <div class="viarc-mesh-gallery">
        ${screens.map(screen => `<figure>
          <img src="${screen.src}" alt="${screen.alt}" width="1320" height="2868" loading="lazy" decoding="async">
          <figcaption>${screen.caption}</figcaption>
        </figure>`).join('')}
      </div>
    </div>
  </section>
  <section id="remote-control" class="editorial-section editorial-surface" aria-labelledby="system-1">
    <div class="editorial-container editorial-section-header">
      <div><p class="editorial-eyebrow">02</p><h2 class="editorial-section-title" id="system-1">Remote Control</h2></div>
    </div>
    ${recording(video, project.previewVideo.poster, 'Remote control from iPhone in full-screen and single-window modes', true)}
  </section>`;
}
