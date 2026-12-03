function createSoundControls() {
  const control = document.getElementById("sound-control");
  const button = document.getElementById("sound");
  const menu = document.getElementById("sound-menu");
  const startButton = document.getElementById("start-music");
  const musicToggle = document.getElementById("music-enabled");
  const effectsToggle = document.getElementById("effects-enabled");
  const music = document.getElementById("background-music");
  const playlist = ["trilha-1.mp3", "trilha-2.mp3", "trilha-3.mp3"];
  const prefix = "roleta-dourada.";
  let track = 0;
  let failedTracks = 0;
  let autoplayBlocked = false;
  let context;
  let effectsBus;

  function readEnabled(key) {
    try { return localStorage.getItem(prefix + key) !== "off"; }
    catch { return true; }
  }

  function remember(key, enabled) {
    try { localStorage.setItem(prefix + key, enabled ? "on" : "off"); }
    catch { }
  }

  musicToggle.checked = readEnabled("music");
  effectsToggle.checked = readEnabled("effects");
  music.volume = .18;

  function updateMusicPrompt() {
    startButton.hidden = !autoplayBlocked || !musicToggle.checked || !menu.hidden;
  }

  function playMusic() {
    if (!musicToggle.checked || !music.paused || failedTracks >= playlist.length) return;
    if (!music.getAttribute("src")) music.src = "assets/media/" + playlist[track];
    music.play()?.catch((error) => {
      if (error.name === "NotAllowedError" && musicToggle.checked && music.paused) {
        autoplayBlocked = true;
        updateMusicPrompt();
      }
    });
  }

  function advanceTrack() {
    track = (track + 1) % playlist.length;
    music.src = "assets/media/" + playlist[track];
    playMusic();
  }

  music.addEventListener("ended", advanceTrack);
  music.addEventListener("playing", () => {
    failedTracks = 0;
    autoplayBlocked = false;
    updateMusicPrompt();
  });
  music.addEventListener("error", () => {
    if (!musicToggle.checked) return;
    failedTracks++;
    if (failedTracks < playlist.length) advanceTrack();
  });

  function resumeEffects() {
    if (!effectsToggle.checked) return;
    try {
      if (!context) {
        const Audio = window.AudioContext || window.webkitAudioContext;
        if (!Audio) return;
        context = new Audio();
        effectsBus = context.createGain();
        effectsBus.gain.value = .7;
        effectsBus.connect(context.destination);
      }
      if (context.state === "suspended") context.resume().catch(() => {});
    } catch { }
  }

  function activateAudio(event) {
    if (!menu.contains(event.target) && !startButton.contains(event.target)) playMusic();
    resumeEffects();
  }

  function setMenu(open) {
    menu.hidden = !open;
    button.setAttribute("aria-expanded", String(open));
    updateMusicPrompt();
  }

  button.addEventListener("click", () => setMenu(menu.hidden));
  startButton.addEventListener("click", playMusic);

  document.addEventListener("pointerdown", (event) => {
    if (event.pointerType === "mouse") activateAudio(event);
  }, { capture: true, passive: true });
  document.addEventListener("pointerup", (event) => {
    if (event.pointerType !== "mouse") activateAudio(event);
  }, { capture: true, passive: true });
  document.addEventListener("click", (event) => {
    if (!menu.hidden && !control.contains(event.target)) setMenu(false);
    activateAudio(event);
  }, true);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      if (!menu.hidden) {
        setMenu(false);
        button.focus();
      }
      return;
    }
    activateAudio(event);
  }, true);

  musicToggle.addEventListener("change", () => {
    remember("music", musicToggle.checked);
    if (!musicToggle.checked) {
      music.pause();
      autoplayBlocked = false;
      updateMusicPrompt();
      return;
    }
    if (failedTracks >= playlist.length) {
      failedTracks = 0;
      music.removeAttribute("src");
    }
    playMusic();
  });

  effectsToggle.addEventListener("change", () => {
    remember("effects", effectsToggle.checked);
    if (effectsBus) effectsBus.gain.value = effectsToggle.checked ? .7 : 0;
    resumeEffects();
  });

  playMusic();

  return function playTone(pitch, volume, duration, offset = 0) {
    if (!effectsToggle.checked || context?.state !== "running") return;
    const oscillator = context.createOscillator();
    const gain = context.createGain();
    const now = context.currentTime + offset;
    oscillator.type = "sine";
    oscillator.frequency.setValueAtTime(pitch, now);
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(.0001, now + duration);
    oscillator.connect(gain).connect(effectsBus);
    oscillator.start(now);
    oscillator.stop(now + duration);
  };
}
