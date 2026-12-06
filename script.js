
const body = document.body;

const openButton = document.getElementById("openButton");
const discoverButton = document.getElementById("discoverButton");
const closeButton = document.getElementById("closeButton");
const reveal = document.getElementById("reveal");

let opening = false;

function openInvitation() {
  if (opening || reveal.classList.contains("visible")) return;

  opening = true;

  // 1. Break the wax seal and open the envelope
  body.classList.add("is-opening");

  // 2. Reveal the invitation stage and open the curtains
  setTimeout(() => {
    reveal.classList.add("visible");
    reveal.setAttribute("aria-hidden", "false");
  }, 1100);

  // Allow another opening after the animation sequence
  setTimeout(() => {
    opening = false;
  }, 4500);
}

function closeInvitation() {
  reveal.classList.remove("visible");
  reveal.setAttribute("aria-hidden", "true");

  setTimeout(() => {
    body.classList.remove("is-opening");
  }, 700);
}

openButton.addEventListener("click", openInvitation);
discoverButton.addEventListener("click", openInvitation);
closeButton.addEventListener("click", closeInvitation);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && reveal.classList.contains("visible")) {
    closeInvitation();
  }
});
