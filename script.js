const A4_SIZE = { width: 210, height: 297 };

const form = document.getElementById("printControls");
const marginInput = document.getElementById("margin");
const designWidthInput = document.getElementById("designWidth");
const scaleOutput = document.getElementById("scaleOutput");
const dynamicPageStyle = document.getElementById("dynamic-print-style");

const MM_TO_INCH = 0.0393701;
const PX_PER_INCH = 96;

const defaults = {
  margin: 12,
  designWidth: 820,
};

function getPageDimensions() {
  return { width: A4_SIZE.width, height: A4_SIZE.height };
}

function mmToPixels(mm) {
  return mm * MM_TO_INCH * PX_PER_INCH;
}

function updateScale() {
  const dimensions = getPageDimensions();
  const pageWidthMm = dimensions.width;
  const pageHeightMm = dimensions.height;
  const marginMm = parseFloat(marginInput.value);
  const designWidth = parseFloat(designWidthInput.value);

  const printableWidthMm = Math.max(pageWidthMm - 2 * marginMm, 0);
  const printableWidthPx = mmToPixels(printableWidthMm);
  const scale = printableWidthPx && designWidth ? printableWidthPx / designWidth : 1;

  document.documentElement.style.setProperty("--page-margin", `${marginMm}mm`);
  document.documentElement.style.setProperty("--page-width", `${pageWidthMm}mm`);
  document.documentElement.style.setProperty("--page-height", `${pageHeightMm}mm`);
  document.documentElement.style.setProperty("--design-width", designWidth);
  document.documentElement.style.setProperty("--content-width-px", printableWidthPx);
  document.documentElement.style.setProperty("--scale", scale);

  scaleOutput.textContent = scale.toFixed(3);

  dynamicPageStyle.textContent = `@page { size: ${pageWidthMm}mm ${pageHeightMm}mm; margin: ${marginMm}mm; }`;
}

function handleFormInput() {
  updateScale();
}

function applyDefaults() {
  marginInput.value = defaults.margin;
  designWidthInput.value = defaults.designWidth;
  updateScale();
}


form.addEventListener("input", handleFormInput);
document.addEventListener("click", (event) => {
  const button = event.target.closest("[data-action]");
  if (!button) return;

  const action = button.dataset.action;
  if (action === "print") {
    window.print();
  }

  if (action === "reset") {
    applyDefaults();
  }
});

function start() {
  applyDefaults();
  updateScale();
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", start);
} else {
  start();
}

