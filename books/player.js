(function () {
  var cfg = window.AUTHOR_SITE_MEDIA || {};

  function bindFilm(mountId, mp4Key, vttKey) {
    var mount = document.getElementById(mountId);
    if (!mount) return;
    var video = mount.querySelector("video");
    var fallback = mount.querySelector(".media-fallback");
    if (!video || !fallback) return;

    var mp4Url = typeof cfg[mp4Key] === "string" ? cfg[mp4Key].trim() : "";
    var vttUrl = vttKey && typeof cfg[vttKey] === "string" ? cfg[vttKey].trim() : "";

    function showFallback() {
      video.hidden = true;
      video.removeAttribute("src");
      while (video.firstChild) video.removeChild(video.firstChild);
      fallback.hidden = false;
    }

    if (!mp4Url) {
      showFallback();
      return;
    }

    fallback.hidden = true;
    video.hidden = false;

    var src = document.createElement("source");
    src.src = mp4Url;
    src.type = "video/mp4";
    src.addEventListener("error", showFallback);
    video.addEventListener("error", showFallback);
    video.appendChild(src);

    if (vttUrl && window.location.protocol !== "file:") {
      var track = document.createElement("track");
      track.kind = "captions";
      track.srclang = "en";
      track.label = "English";
      track.src = vttUrl;
      track.default = true;
      video.appendChild(track);
    }

    if (
      (window.location.protocol === "http:" || window.location.protocol === "https:") &&
      mp4Url.indexOf("./") === 0 &&
      typeof window.fetch === "function"
    ) {
      window
        .fetch(mp4Url, { method: "HEAD" })
        .then(function (res) {
          if (!res.ok) showFallback();
        })
        .catch(showFallback);
    }
  }

  bindFilm("mount-five-failures", "fiveFailuresMp4", "fiveFailuresVtt");
  bindFilm("mount-hollow-triangle", "hollowTriangleMp4", null);

  var slot = document.getElementById("contact-slot");
  if (slot) {
    var addr = [
      slot.getAttribute("data-u"),
      String.fromCharCode(64),
      slot.getAttribute("data-d"),
      ".",
      slot.getAttribute("data-t")
    ].join("");
    var link = document.createElement("a");
    link.href = "mail" + "to:" + addr;
    link.textContent = addr;
    slot.textContent = "";
    slot.appendChild(link);
  }
})();
