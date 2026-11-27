// The same media node stays under the existing playback and resize observers.
const dialog = document.createElement('dialog');
dialog.className = 'project-demo-dialog';
dialog.dataset.lenisPrevent = '';
const close = document.createElement('button');
close.type = 'button';
close.className = 'project-demo-close';
close.setAttribute('aria-label', 'Close demo');
close.textContent = '×';
close.autofocus = true;
dialog.append(close);

// WebKit otherwise redirects a tap on a plain caption to the nearby thumbnail.
for (const title of document.querySelectorAll('.project-name, .project-additional h3')) {
  title.addEventListener('touchend', event => {
    if (event.cancelable && !event.touches.length) event.preventDefault();
  }, { passive: false });
}

let tile, player, opener;

function movePlayer(parent) {
  if (parent.moveBefore) parent.moveBefore(player, null);
  else parent.append(player);
}

document.addEventListener('click', event => {
  const button = event.target.closest('.project-expand');
  if (!button || opener) return;
  opener = button;
  player = button.parentElement;
  tile = player.parentElement;
  tile.closest('.projects').append(dialog);
  dialog.setAttribute('aria-label', tile.closest('li').querySelector('h2, h3').textContent + ' demo');
  dialog.showModal();
  movePlayer(dialog);
});

close.addEventListener('click', () => dialog.close());
dialog.addEventListener('click', event => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener('close', () => {
  movePlayer(tile);
  dialog.remove();
  opener.focus({ preventScroll: true });
  tile = player = opener = null;
});
