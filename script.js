(function () {
  var site = window.SITE || {};

  // Download buttons: stay "Coming soon" until config.js has a valid https link.
  var url = (site.downloadUrl || "").trim();
  if (/^https:\/\/\S+$/i.test(url)) {
    document.querySelectorAll("[data-download]").forEach(function (button) {
      var link = document.createElement("a");
      link.className = button.className;
      link.href = url;
      link.textContent = "Download for Android";
      button.replaceWith(link);
    });
    document.querySelectorAll("[data-before-launch]").forEach(function (el) { el.hidden = true; });
    document.querySelectorAll("[data-after-launch]").forEach(function (el) { el.hidden = false; });
  }

  // Contact email
  var email = (site.contactEmail || "").trim();
  if (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    document.querySelectorAll("[data-email]").forEach(function (el) {
      var link = document.createElement("a");
      link.href = "mailto:" + email;
      link.textContent = email;
      el.replaceWith(link);
    });
  }

  // Hero: bowl the ball at the chalk stumps again
  var scene = document.getElementById("scene");
  var bowl = document.getElementById("bowl");
  if (scene && bowl) {
    bowl.hidden = false;
    bowl.addEventListener("click", function () {
      scene.classList.remove("play");
      void scene.getBoundingClientRect(); // restart the animation
      scene.classList.add("play");
    });
  }
})();
