
document.addEventListener("DOMContentLoaded", function() {
  const pages = {
    "index.html": 0,
    "imagen.html": 1,
    "audio.html": 2,
    "video.html": 3,
    "embebido.html": 4,
    "opcional.html": 5
  };
  const navLinks = document.querySelectorAll("nav a");
  navLinks.forEach((link, idx) => {
    if (window.location.pathname.endsWith(Object.keys(pages)[idx])) {
      link.style.background = "#8bc34a";
      link.style.color = "#fff";
    }
  });
  document.querySelectorAll(".download-btn[data-src]").forEach(btn => {
    btn.addEventListener("click", function() {
      const url = btn.getAttribute("data-src");
      const a = document.createElement("a");
      a.href = url;
      a.download = "";
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
    });
  });
});