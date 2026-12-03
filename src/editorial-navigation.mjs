export function topBarNav() {
  const link = (href, label) =>
    `<a href="${href}"><span class="top-bar-label"><span>${label}</span><span aria-hidden="true">${label}</span></span></a>`;
  return `<nav class="top-bar" aria-label="Sections">
    <div class="top-bar-glass-mask" aria-hidden="true"><div class="top-bar-glass"></div></div>
    <div class="top-bar-group">
      ${link('#overview', 'Overview')}
      ${link('#architecture', 'Architecture')}
      ${link('#systems', 'Systems')}
    </div>
    <div class="top-bar-group">
      ${link('#philosophy', 'Philosophy')}
      ${link('/projects/', 'Projects')}
    </div>
  </nav>`;
}
