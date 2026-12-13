const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

function closeMenu() {
  if (!menuToggle || !navLinks) return;
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
  menuToggle.setAttribute("aria-label", "Open navigation");
  menuToggle.textContent = "☰";
}

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuToggle.textContent = isOpen ? "×" : "☰";
  });

  navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") closeMenu();
  });
}

const sourceText = document.getElementById("sourceText");
const formattedText = document.getElementById("formattedText");
const demoMessage = document.getElementById("demoMessage");
const originalSample = sourceText?.value || "";

function escapeHtml(text) {
  return text.replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);
}

function titleCase(text) {
  const smallWords = new Set(["a", "an", "and", "at", "but", "for", "in", "nor", "of", "on", "or", "the", "to", "with"]);
  return text.toLowerCase().split(/\s+/).map((word, index) => {
    if (index > 0 && smallWords.has(word)) return word;
    return word.replace(/^([a-z])/, letter => letter.toUpperCase());
  }).join(" ");
}

const formatButton = document.getElementById("formatButton");
formatButton?.addEventListener("click", () => {
  const lines = sourceText.value.split(/\r?\n/).map(line => line.trim()).filter(Boolean);
  if (!lines.length) {
    formattedText.innerHTML = "<p>Please enter some sample text first.</p>";
    demoMessage.textContent = "No text to format.";
    return;
  }

  const heading = escapeHtml(titleCase(lines[0].replace(/[.!?]+$/, "")));
  const paragraphs = lines.slice(1).map(line => {
    const cleaned = line.replace(/\s+/g, " ").replace(/(^|[.!?]\s+)([a-z])/g,
      (match, prefix, letter) => prefix + letter.toUpperCase());
    return `<p>${escapeHtml(cleaned)}</p>`;
  }).join("");

  formattedText.innerHTML = `<h4>${heading}</h4>${paragraphs || "<p>Source text formatted and ready for review.</p>"}`;
  demoMessage.textContent = "Demo formatted. Always verify against the original source.";
});

const resetButton = document.getElementById("resetButton");
resetButton?.addEventListener("click", () => {
  sourceText.value = originalSample;
  formattedText.innerHTML = "<h4>The Importance of Reading</h4><p>Reading helps us learn new ideas. It improves vocabulary and imagination.</p><p>A regular reading habit can support learning throughout life.</p>";
  demoMessage.textContent = "";
});

const copyEmailButton = document.getElementById("copyEmail");
copyEmailButton?.addEventListener("click", async () => {
  const message = document.getElementById("copyMessage");
  try {
    await navigator.clipboard.writeText("avisheknayeksocial@gmail.com");
    message.textContent = "Email copied!";
  } catch {
    message.textContent = "Email: avisheknayeksocial@gmail.com";
  }
});

const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
