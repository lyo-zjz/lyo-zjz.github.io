export function projectPhilosophy(body, surfaceClass = '') {
  return `<section class="project-philosophy${surfaceClass ? ' ' + surfaceClass : ''}" id="philosophy" aria-labelledby="philosophy-title">
    <div class="project-philosophy-inner">
      <h2 id="philosophy-title">My Philosophy</h2>
      ${body.split('\n\n').map(paragraph => `<p>${paragraph}</p>`).join('\n      ')}
    </div>
  </section>`;
}
