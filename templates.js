const CATEGORIES = ["Modern", "Classic", "Minimal", "Executive", "Creative"];

const PALETTES = [
  { bg: "#ffffff", accent: "#2563eb", ink: "#111827", muted: "#4b5563" },
  { bg: "#f8fafc", accent: "#0f172a", ink: "#0f172a", muted: "#475569" },
  { bg: "#ffffff", accent: "#0d9488", ink: "#134e4a", muted: "#475569" },
  { bg: "#fefce8", accent: "#b45309", ink: "#1c1917", muted: "#57534e" },
  { bg: "#f0f9ff", accent: "#0284c7", ink: "#0c4a6e", muted: "#475569" },
  { bg: "#f0fdf4", accent: "#15803d", ink: "#14532d", muted: "#4b5563" },
  { bg: "#fdf2f8", accent: "#be185d", ink: "#500724", muted: "#6b7280" },
  { bg: "#ffffff", accent: "#4f46e5", ink: "#1e1b4b", muted: "#4b5563" }
];

const FONTS = [
  '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  'Georgia, Cambria, "Times New Roman", serif',
  '"Trebuchet MS", "Segoe UI", sans-serif',
  'Verdana, Geneva, sans-serif'
];

const STYLE_NAMES = [
  "Horizon", "Vanguard", "Atlas", "Clearline", "Studio", "Monolith",
  "Pulse", "Meridian", "Draft", "Summit", "Crest", "Breeze",
  "Cobalt", "Serif Pro", "Compact", "Sidebar", "Editorial", "Grid",
  "Nova", "Keynote"
];

function buildDefaultBlocks(palette, layoutMode) {
  if (layoutMode === 1) {
    // Sidebar / Left-accent style
    return [
      { id: "b1", type: "heading", x: 40, y: 42, width: 230, height: 46, fontSize: 26, color: palette.accent, text: "Your Full Name" },
      { id: "b2", type: "text", x: 40, y: 92, width: 225, height: 70, fontSize: 13, color: palette.muted, text: "Role / Title\nyou@email.com\nCity, Country" },
      { id: "b3", type: "heading", x: 40, y: 190, width: 220, height: 28, fontSize: 16, color: palette.ink, text: "Skills" },
      { id: "b4", type: "text", x: 40, y: 222, width: 225, height: 140, fontSize: 13, color: palette.ink, text: "• Skill One\n• Skill Two\n• Skill Three\n• Tools & Software" },
      { id: "b5", type: "heading", x: 300, y: 46, width: 440, height: 32, fontSize: 18, color: palette.accent, text: "Experience" },
      { id: "b6", type: "text", x: 300, y: 84, width: 445, height: 180, fontSize: 14, color: palette.ink, text: "Job Title — Company (2024 – Present)\n• Delivered measurable improvements and clean workflows.\n• Partnered with teammates to hit key milestones.\n\nEarlier Role — Organization (2022 – 2024)\n• Supported daily operations, reporting, and customer needs." },
      { id: "b7", type: "heading", x: 300, y: 290, width: 440, height: 32, fontSize: 18, color: palette.accent, text: "Education & Projects" },
      { id: "b8", type: "text", x: 300, y: 328, width: 445, height: 140, fontSize: 14, color: palette.muted, text: "Degree / Course — Institution (Year)\nKey Project: Brief summary of what you built and achieved." }
    ];
  }

  // Standard clean layout
  return [
    { id: "b1", type: "heading", x: 48, y: 44, width: 460, height: 46, fontSize: 30, color: palette.ink, text: "Your Full Name" },
    { id: "b2", type: "text", x: 48, y: 92, width: 520, height: 28, fontSize: 14, color: palette.accent, text: "Role / Title • City, Country • you@email.com • Portfolio / LinkedIn" },
    { id: "b3", type: "divider", x: 48, y: 128, width: 696, height: 22, color: palette.accent },
    { id: "b4", type: "heading", x: 48, y: 158, width: 300, height: 30, fontSize: 18, color: palette.accent, text: "Experience" },
    { id: "b5", type: "text", x: 48, y: 194, width: 696, height: 155, fontSize: 14, color: palette.ink, text: "Job Title — Company Name (2024 – Present)\n• Built key features and improved workflow speed.\n• Collaborated with team members to ship reliable updates on schedule.\n\nPrevious Role — Organization (2022 – 2024)\n• Handled daily operations, documentation, and client support." },
    { id: "b6", type: "heading", x: 48, y: 372, width: 300, height: 30, fontSize: 18, color: palette.accent, text: "Education & Skills" },
    { id: "b7", type: "text", x: 48, y: 408, width: 696, height: 140, fontSize: 14, color: palette.muted, text: "Degree / Course — College or University (Year)\n\nKey Skills: Communication, Problem Solving, Tools, Teamwork" }
  ];
}

const CV_TEMPLATES = Array.from({ length: 100 }, (_, index) => {
  const category = CATEGORIES[index % CATEGORIES.length];
  const palette = PALETTES[index % PALETTES.length];
  const fontFamily = FONTS[index % FONTS.length];
  const baseName = STYLE_NAMES[index % STYLE_NAMES.length];
  const variant = Math.floor(index / STYLE_NAMES.length) + 1;
  const layoutMode = index % 2;

  return {
    id: `tpl-${index + 1}`,
    number: index + 1,
    name: `${baseName} ${variant}`,
    category,
    bg: palette.bg,
    accent: palette.accent,
    ink: palette.ink,
    fontFamily,
    blocks: buildDefaultBlocks(palette, layoutMode)
  };
});
