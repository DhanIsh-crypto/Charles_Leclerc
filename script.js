const deck = document.getElementById("deck");
const panels = [...document.querySelectorAll(".panel")];
const dots = [...document.querySelectorAll(".rail-dot")];
const fill = document.getElementById("progressFill");
const currentLabel = document.getElementById("currentSlide");
let active = 0;
let startY = 0;

function jumpTo(i) {
  const next = Math.max(0, Math.min(panels.length - 1, i));
  panels[next].scrollIntoView({ behavior: "smooth", block: "start" });
}
dots.forEach((dot, i) => dot.addEventListener("click", e => {
  e.preventDefault();
  jumpTo(i);
}));
deck.addEventListener("scroll", () => {
  const next = Math.max(0, Math.min(panels.length - 1, Math.round(deck.scrollTop / window.innerHeight)));
  if (next !== active) {
    active = next;
    dots.forEach((dot, i) => dot.classList.toggle("active", i === active));
    fill.style.width = `${((active + 1) / panels.length) * 100}%`;
    currentLabel.textContent = String(active + 1).padStart(2, "0");
  }
}, { passive: true });
document.addEventListener("keydown", e => {
  if (["ArrowDown", "PageDown", " "].includes(e.key)) { e.preventDefault(); jumpTo(active + 1); }
  if (["ArrowUp", "PageUp"].includes(e.key)) { e.preventDefault(); jumpTo(active - 1); }
  if (e.key === "Home") jumpTo(0);
  if (e.key === "End") jumpTo(panels.length - 1);
});
deck.addEventListener("touchstart", e => { startY = e.changedTouches[0].screenY; }, { passive: true });
deck.addEventListener("touchend", e => {
  const delta = startY - e.changedTouches[0].screenY;
  if (Math.abs(delta) > 70) jumpTo(active + (delta > 0 ? 1 : -1));
}, { passive: true });
