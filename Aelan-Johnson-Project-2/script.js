// This interaction shows or hides extra information in the About Me section.

const toggleButton = document.getElementById("toggleBio");
const extraBio = document.getElementById("extraBio");

toggleButton.addEventListener("click", function () {
  extraBio.classList.toggle("hidden");

  const isHidden = extraBio.classList.contains("hidden");

  if (isHidden) {
    toggleButton.textContent = "Learn More About Me";
    toggleButton.setAttribute("aria-expanded", "false");
  } else {
    toggleButton.textContent = "Show Less";
    toggleButton.setAttribute("aria-expanded", "true");
  }
});