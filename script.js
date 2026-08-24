document.addEventListener("DOMContentLoaded", () => {
  const form = document.querySelector("#form");
  const message = document.querySelector("#form-message");
  if (form) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      message.textContent = "Thanks! Your message is ready to be connected to your email service.";
      form.reset();
    });
  }
});
document.addEventListener("DOMContentLoaded", () => {
  const holoOverlay = document.querySelector(".holo-overlay");

  if (holoOverlay) {
    window.addEventListener("mousemove", (e) => {
      holoOverlay.style.setProperty("--cursor-x", `${e.clientX}px`);
      holoOverlay.style.setProperty("--cursor-y", `${e.clientY}px`);
    });
  }
});
