/**
 * AkariNet voice option — loads PocketTTS Lite from the PocketTTS repo (Pages).
 * Offline int8 + Akari embedding + fixed enhancement / 1.1× varispeed.
 */
(function () {
  'use strict';
  var SRC = 'https://76836.github.io/AkariNet-PocketTTS/lite/voice.js';
  if (window.__pocketTtsLiteLoading) return;
  window.__pocketTtsLiteLoading = true;
  // Claim speak early so boot does not fall back to speechSynthesis
  window._speechQueue = window._speechQueue || [];
  if (!window.speak) {
    window.speak = function (t) {
      if (window.tts && window.tts.isReady && window.tts.speak) window.tts.speak(t);
      else window._speechQueue.push(String(t || ''));
    };
  }
  var s = document.createElement('script');
  s.src = SRC;
  s.async = true;
  s.onerror = function () {
    console.error('[PocketTTS Lite] failed to load', SRC);
  };
  document.head.appendChild(s);
})();
