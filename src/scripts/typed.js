// Cycles through the words in data-words with a typing effect.
export default function initTyped() {
  const el = document.querySelector(".typed");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const words = (el.dataset.words || "").split("|").filter(Boolean);
  if (words.length < 2) return;

  let w = 0;
  let i = words[0].length;
  let deleting = true;

  const tick = () => {
    i += deleting ? -1 : 1;
    el.textContent = words[w].slice(0, i);

    let delay = deleting ? 40 : 80;
    if (!deleting && i === words[w].length) {
      deleting = true;
      delay = 2200;
    } else if (deleting && i === 0) {
      deleting = false;
      w = (w + 1) % words.length;
      delay = 300;
    }
    setTimeout(tick, delay);
  };

  setTimeout(tick, 2200);
}
