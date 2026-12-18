const MD_KEY = "synthcv.md.v1";
const THEME_KEY = "synthcv.theme.v1";
const AI_KEY_STORAGE = "synthcv.apikey.v1";
const AI_PROV_STORAGE = "synthcv.provider.v1";

const editor = document.getElementById("editor");
const preview = document.getElementById("resumePreview");
const saveState = document.getElementById("saveState");
const themeToggleBtn = document.getElementById("themeToggleBtn");
const aiToggleBtn = document.getElementById("aiToggleBtn");
const aiPanel = document.getElementById("aiPanel");
const aiStatus = document.getElementById("aiStatus");

const targetRoleInput = document.getElementById("targetRole");
const aiProviderSelect = document.getElementById("aiProvider");
const userApiKeyInput = document.getElementById("userApiKey");
const rawNotesInput = document.getElementById("rawNotes");
const generateBtn = document.getElementById("generateBtn");
const polishSelectionBtn = document.getElementById("polishSelectionBtn");

marked.setOptions({ breaks: true });

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);
  localStorage.setItem(THEME_KEY, theme);
  themeToggleBtn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
}

function syncPreview() {
  const md = editor.value;
  preview.innerHTML = marked.parse(md);
  localStorage.setItem(MD_KEY, md);
  saveState.textContent = "SYNCED // LOCAL";
}

setTheme(localStorage.getItem(THEME_KEY) || "dark");
editor.value = localStorage.getItem(MD_KEY) || DEFAULT_RESUME_MD;
aiProviderSelect.value = localStorage.getItem(AI_PROV_STORAGE) || "gemini";
userApiKeyInput.value = localStorage.getItem(AI_KEY_STORAGE) || "";
syncPreview();

editor.addEventListener("input", syncPreview);

themeToggleBtn.addEventListener("click", () => {
  const current = document.documentElement.getAttribute("data-theme");
  setTheme(current === "dark" ? "light" : "dark");
});

aiToggleBtn.addEventListener("click", () => {
  aiPanel.classList.toggle("hidden");
});

userApiKeyInput.addEventListener("change", () => {
  localStorage.setItem(AI_KEY_STORAGE, userApiKeyInput.value.trim());
});

aiProviderSelect.addEventListener("change", () => {
  localStorage.setItem(AI_PROV_STORAGE, aiProviderSelect.value);
});

async function runAI(mode) {
  aiStatus.textContent = "Generating Markdown...";
  generateBtn.disabled = true;
  polishSelectionBtn.disabled = true;
  try {
    const result = await callResumeAI({
      mode,
      role: targetRoleInput.value.trim(),
      notes: rawNotesInput.value.trim(),
      currentMarkdown: editor.value,
      provider: aiProviderSelect.value,
      apiKey: userApiKeyInput.value.trim()
    });
    editor.value = result;
    syncPreview();
    aiStatus.textContent = "Updated Markdown resume.";
  } catch (err) {
    aiStatus.textContent = err.message;
  } finally {
    generateBtn.disabled = false;
    polishSelectionBtn.disabled = false;
  }
}

generateBtn.addEventListener("click", () => runAI("generate"));
polishSelectionBtn.addEventListener("click", () => runAI("polish"));

document.getElementById("downloadMdBtn").addEventListener("click", () => {
  const blob = new Blob([editor.value], { type: "text/markdown;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "resume.md";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("printBtn").addEventListener("click", () => {
  window.print();
});
