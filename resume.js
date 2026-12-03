const paper = document.querySelector('#paper');
const preview = document.querySelector('#page-image');
const transcript = document.querySelector('#transcript');
const readMode = document.querySelector('#read-mode');
const replay = document.querySelector('#replay');
const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
function assemble() {
  if (reducedMotion.matches || paper.hidden) return;
  paper.classList.remove('assembling');
  void paper.offsetWidth;
  paper.classList.add('assembling');
}
function setReadingView(enabled) {
  transcript.hidden = !enabled;
  paper.hidden = enabled;
  readMode.setAttribute('aria-pressed', String(enabled));
  readMode.textContent = enabled ? 'Original layout' : 'Reading view';
  replay.hidden = enabled || reducedMotion.matches;
}
readMode.hidden = false;
setReadingView(false);
readMode.addEventListener('click', () => setReadingView(transcript.hidden));
replay.addEventListener('click', assemble);
reducedMotion.addEventListener('change', () => setReadingView(!transcript.hidden));
preview.decode().then(assemble).catch(() => {
  setReadingView(true);
  readMode.hidden = true;
});
