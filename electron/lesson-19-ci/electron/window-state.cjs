const { screen } = require('electron');

const DEFAULT = { width: 1100, height: 760 };

// Read the saved size and position. A window must never come back off screen.
function loadState(store) {
  let saved = null;
  try {
    saved = JSON.parse(store.getSetting('window') ?? 'null');
  } catch {
    // damaged setting: use the defaults
  }
  if (!saved || !Number.isFinite(saved.width) || !Number.isFinite(saved.height)) return { ...DEFAULT };

  // The monitor it was on may be gone. Keep the position only if the window still touches a screen.
  const onScreen = screen.getAllDisplays().some(({ workArea: a }) =>
    Number.isFinite(saved.x) && Number.isFinite(saved.y) &&
    saved.x < a.x + a.width && saved.x + saved.width > a.x &&
    saved.y < a.y + a.height && saved.y + saved.height > a.y
  );
  return onScreen ? saved : { width: saved.width, height: saved.height }; // no x and y: the OS centers it
}

// Save on resize and move (after a short pause), and once more on close
function keepState(win, store) {
  let timer;
  const save = () => {
    if (win.isDestroyed() || win.isMinimized() || win.isFullScreen()) return;
    const maximized = win.isMaximized();
    const bounds = maximized ? win.getNormalBounds() : win.getBounds(); // the normal size, not the maximized one
    store.setSetting('window', JSON.stringify({ ...bounds, maximized }));
  };
  const later = () => {
    clearTimeout(timer);
    timer = setTimeout(save, 400);
  };
  win.on('resize', later);
  win.on('move', later);
  win.on('close', save);
  return save;
}

module.exports = { loadState, keepState };
