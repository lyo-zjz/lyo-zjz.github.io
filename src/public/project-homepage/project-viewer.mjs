// The same media node stays under the existing playback and resize observers.
const dialog = document.createElement('dialog');
dialog.className = 'project-demo-dialog';
dialog.dataset.lenisPrevent = '';
const close = document.createElement('button');
close.type = 'button';
close.className = 'project-demo-close';
close.setAttribute('aria-label', 'Close demo');
dialog.append(close);
const caption = document.createElement('p');
caption.className = 'project-demo-caption';
caption.id = 'expanded-demo-caption';

// WebKit otherwise redirects a tap on a plain caption to the nearby thumbnail.
for (const title of document.querySelectorAll('.project-name, .project-additional h3')) {
  title.addEventListener('touchend', event => {
    if (event.cancelable && !event.touches.length) event.preventDefault();
  }, { passive: false });
}

let tile, player, opener, restoreFocus;

function movePlayer(parent) {
  if (parent.moveBefore) parent.moveBefore(player, null);
  else parent.append(player);
}

document.addEventListener('click', event => {
  const button = event.target.closest('.project-expand');
  if (!button || opener) return;
  restoreFocus = event.detail === 0 || document.activeElement === button;
  opener = button;
  player = button.parentElement;
  tile = player.parentElement;
  const row = tile.closest('li');
  const description = row.querySelector('.project-demo-caption');
  tile.closest('.projects').append(dialog);
  dialog.setAttribute('aria-label', row.querySelector('h2, h3').textContent + ' demo');
  if (description) {
    caption.textContent = description.textContent;
    dialog.append(caption);
    dialog.setAttribute('aria-describedby', caption.id);
  }
  close.autofocus = event.detail === 0;
  dialog.autofocus = !close.autofocus;
  dialog.showModal();
  movePlayer(dialog);
});

dialog.addEventListener('keydown', () => { restoreFocus = true; });
close.addEventListener('click', () => dialog.close());
dialog.addEventListener('close', () => {
  movePlayer(tile);
  caption.remove();
  dialog.removeAttribute('aria-describedby');
  dialog.remove();
  if (restoreFocus) opener.focus({ preventScroll: true });
  tile = player = opener = null;
});
