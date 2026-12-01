import initReveal from "./scripts/reveal";
import initTiltEffect from "./scripts/tiltAnimation";
import initNav from "./scripts/nav";
import initTyped from "./scripts/typed";

initNav();
initReveal();
initTyped();
initTiltEffect();

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
