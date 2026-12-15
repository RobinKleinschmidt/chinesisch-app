/* Android-WebView kennt speechSynthesis nicht: auf die native Sprachausgabe abbilden. */
(function () {
  const synth = {
    onvoiceschanged: null,
    getVoices: () => AndroidSpeech.ready() ? [{ lang: "zh-CN", name: "Chinesisch (Android)" }] : [],
    speak: u => AndroidSpeech.speak(u.text, u.rate || 1),
    cancel: () => AndroidSpeech.stop(),
    resume: () => {}
  };
  Object.defineProperty(window, "speechSynthesis", { value: synth, configurable: true });
  window.SpeechSynthesisUtterance = function (text) { this.text = text; this.rate = 1; this.lang = ""; this.voice = null; };
  window.__voicesChanged = () => synth.onvoiceschanged && synth.onvoiceschanged();

  /* Bisherigen Lernstand aus der Web-Version einmalig übernehmen. */
  try {
    if (!localStorage.getItem("cn-vocab-v2")) {
      const seed = {};
      for (const h of ["懂", "说", "为什么", "哪儿", "那", "对不起"]) seed[h] = { s: 0, c: 0, w: 1, t: 1795817818735 };
      seed["钱"] = { s: 1, c: 1, w: 0, t: 1796254255374 };
      localStorage.setItem("cn-vocab-v2", JSON.stringify(seed));
    }
  } catch (e) {}
})();
