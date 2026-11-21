(function () {
  const link = document.getElementById("legacy-record-link");
  if (!link) return;

  const anchors = new Set(link.dataset.recordAnchors.split(" "));
  function followRecordAnchor() {
    let anchor;
    try {
      anchor = decodeURIComponent(window.location.hash.slice(1));
    } catch {
      return;
    }
    if (!anchors.has(anchor)) return;

    const destination = new URL(link.href);
    destination.search = window.location.search;
    destination.hash = window.location.hash;
    window.location.replace(destination);
  }

  followRecordAnchor();
  window.addEventListener("hashchange", followRecordAnchor);
})();
