(() => {
  const measurementId = "G-TP8BZG65VJ";
  if (!/^G-[A-Z0-9]+$/.test(measurementId) || location.origin !== "https://jimmybranch.com") return;

  window.dataLayer = window.dataLayer || [];
  function gtag() {
    window.dataLayer.push(arguments);
  }

  gtag("js", new Date());
  gtag("config", measurementId);

  const tag = document.createElement("script");
  tag.async = true;
  tag.src = `https://www.googletagmanager.com/gtag/js?id=${measurementId}`;
  document.head.append(tag);

  document.querySelectorAll("[data-analytics-event]").forEach((link) => {
    link.addEventListener("click", () => {
      gtag("event", link.dataset.analyticsEvent);
    });
  });
})();
