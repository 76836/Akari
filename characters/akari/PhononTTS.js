/**
 * Phonon TTS loader — Gradium Phonon 6.8M EN (CC BY-NC 4.0).
 * Hosted offline pack: https://76836.github.io/AkariNet-PhononTTS/
 */
(function () {
  'use strict';
  var SRC = 'https://76836.github.io/AkariNet-PhononTTS/voice.js';
  var s = document.createElement('script');
  s.src = SRC + '?t=' + Date.now();
  s.async = true;
  s.onerror = function () { console.error('[PhononTTS] failed to load', SRC); };
  document.head.appendChild(s);
})();
