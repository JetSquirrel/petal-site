// Points the main download button at the package for the reader's system. Without a match it goes to the list.
(() => {
  const platform = navigator.userAgentData?.platform ?? navigator.platform ?? "";
  if (/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) || (/Mac/.test(platform) && navigator.maxTouchPoints > 1)) return;
  const os = /Win/i.test(platform) ? "windows" : /Mac/i.test(platform) ? "macos" : /Linux/i.test(platform) ? "linux" : "";
  const link = os && document.querySelector(`[data-os="${os}"]`);
  const button = document.querySelector("[data-download]");
  if (!link || !button) return;
  button.href = link.href;
  button.textContent = button.dataset.download.replace("{os}", { windows: "Windows", macos: "macOS", linux: "Linux" }[os]);
  document.querySelector("[data-download-note]").textContent = link.dataset.note;
})();
