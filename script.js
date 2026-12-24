document.addEventListener("DOMContentLoaded", function () {
  const navToggle = document.getElementById("navToggle");
  const navLinks = document.getElementById("navLinks");
  const downloadResumeLink = document.getElementById("downloadResumeLink");
  const downloadStatus = document.getElementById("downloadStatus");

  // Mobile navigation toggle
  if (navToggle && navLinks) {
    navToggle.addEventListener("click", function () {
      const isOpen = navLinks.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        navLinks.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
      });
    });
  }

  // Feedback message when downloading PDF
  if (downloadResumeLink && downloadStatus) {
    downloadResumeLink.addEventListener("click", function () {
      downloadStatus.textContent = "Downloading Sakshi_Chatur_Resume.pdf...";
      setTimeout(function () {
        downloadStatus.textContent = "";
      }, 4000);
    });
  }
});
