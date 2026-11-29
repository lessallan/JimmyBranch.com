(() => {
  const dialog = document.querySelector(".road-map-viewer");
  if (!dialog?.showModal) return;

  const title = dialog.querySelector("h2");
  const viewport = dialog.querySelector(".road-map-scroll");
  const image = viewport.querySelector("img");
  const zoomIn = dialog.querySelector('[data-map-zoom="in"]');
  const zoomOut = dialog.querySelector('[data-map-zoom="out"]');
  const fit = dialog.querySelector('[data-map-zoom="reset"]');
  const status = dialog.querySelector("output");
  const zoomLevels = [1, 1.5, 2, 3, 4];
  let level = 0;
  let trigger;

  function updateZoom(nextLevel) {
    const centerX = (viewport.scrollLeft + viewport.clientWidth / 2) / image.offsetWidth;
    const centerY = (viewport.scrollTop + viewport.clientHeight / 2) / image.offsetHeight;
    level = nextLevel;
    image.style.width = `${zoomLevels[level] * 100}%`;
    viewport.scrollLeft = centerX * image.offsetWidth - viewport.clientWidth / 2;
    viewport.scrollTop = centerY * image.offsetHeight - viewport.clientHeight / 2;
    zoomOut.disabled = level === 0;
    zoomIn.disabled = level === zoomLevels.length - 1;
    status.textContent = `${zoomLevels[level] * 100}%`;
  }

  for (const link of document.querySelectorAll(".road-map-open")) {
    link.setAttribute("aria-haspopup", "dialog");
    link.addEventListener("click", (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      trigger = link;
      title.textContent = link.dataset.mapTitle;
      image.src = link.href;
      image.alt = link.querySelector("img").alt;
      dialog.showModal();
      updateZoom(0);
      viewport.scrollTo(0, 0);
    });
  }

  zoomIn.addEventListener("click", () => updateZoom(level + 1));
  zoomOut.addEventListener("click", () => updateZoom(level - 1));
  fit.addEventListener("click", () => updateZoom(0));
  dialog.addEventListener("close", () => trigger?.focus());
})();
