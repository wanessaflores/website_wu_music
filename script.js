(() => {
  const audio = document.getElementById('soundtrack');
  const toggleBtn = document.getElementById('audio-toggle');

  if (!audio || !toggleBtn) return;

  let userPaused = false;

  const updateButtonState = (playing) => {
    toggleBtn.classList.toggle('is-playing', playing);
    toggleBtn.setAttribute('aria-pressed', String(playing));
    toggleBtn.setAttribute('aria-label', playing ? 'Pausar música' : 'Tocar música');
  };

  const tryAutoPlay = () => {
    if (userPaused) return;
    const playPromise = audio.play();
    if (playPromise !== undefined) {
      playPromise
        .then(() => {
          updateButtonState(true);
        })
        .catch(() => {
          updateButtonState(false);
        });
    }
  };

  const handleFirstInteraction = (event) => {
    if (toggleBtn.contains(event.target)) return;
    if (!userPaused && audio.paused) {
      tryAutoPlay();
    }
  };

  toggleBtn.addEventListener('click', () => {
    if (audio.paused) {
      userPaused = false;
      audio
        .play()
        .then(() => updateButtonState(true))
        .catch(() => updateButtonState(false));
    } else {
      userPaused = true;
      audio.pause();
      updateButtonState(false);
    }
  });

  audio.addEventListener('play', () => updateButtonState(true));
  audio.addEventListener('pause', () => updateButtonState(false));

  document.addEventListener('pointerdown', handleFirstInteraction, { once: true });
  document.addEventListener('keydown', handleFirstInteraction, { once: true });

  updateButtonState(!audio.paused);
  tryAutoPlay();
})();
