// A click/tap must not inherit the keyboard outline after dialog focus restoration.
(function () {
  const root = document.documentElement;
  root.dataset.focusMode = 'pointer';
  document.addEventListener('pointerdown', function () {
    root.dataset.focusMode = 'pointer';
  }, true);
  document.addEventListener('keydown', function (event) {
    if (event.key === 'Tab') root.dataset.focusMode = 'keyboard';
  }, true);
})();
