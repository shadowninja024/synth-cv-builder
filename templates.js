const CATEGORIES = ["Modern", "Classic", "Minimal", "Executive", "Creative"];

const FONTS = {
  sans: '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif',
  serif: 'Georgia, Cambria, "Times New Roman", serif',
  humanist: '"Trebuchet MS", "Segoe UI", sans-serif',
  mono: '"Courier New", Courier, monospace'
};

function makeMiniPreview(bg, accent, ink, variant) {
  switch (variant) {
    case "sidebar-left":
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; display:grid; grid-template-columns:34% 66%; padding:0; overflow:hidden;">
          <div style="background:${accent}; padding:8px 6px; display:flex; flex-direction:column; gap:5px;">
            <div style="width:20px; height:20px; border-radius:50%; background:rgba(255,255,255,0.35);"></div>
            <div style="height:4px; width:80%; background:#fff; opacity:0.9; border-radius:2px;"></div>
            <div style="height:3px; width:60%; background:#fff; opacity:0.6; border-radius:2px;"></div>
            <div style="height:3px; width:75%; background:#fff; opacity:0.45; border-radius:2px; margin-top:6px;"></div>
            <div style="height:3px; width:55%; background:#fff; opacity:0.45; border-radius:2px;"></div>
          </div>
          <div style="padding:8px;">
            <div style="height:6px; width:72%; background:${ink}; opacity:0.85; border-radius:2px; margin-bottom:4px;"></div>
            <div style="height:3px; width:48%; background:${accent}; border-radius:2px; margin-bottom:8px;"></div>
            <div style="height:3px; width:95%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
            <div style="height:3px; width:82%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:7px;"></div>
            <div style="height:3px; width:90%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
            <div style="height:3px; width:64%; background:${ink}; opacity:0.2; border-radius:2px;"></div>
          </div>
        </div>`;
    case "sidebar-right":
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; display:grid; grid-template-columns:66% 34%; padding:0; overflow:hidden;">
          <div style="padding:8px;">
            <div style="height:6px; width:72%; background:${ink}; opacity:0.85; border-radius:2px; margin-bottom:4px;"></div>
            <div style="height:3px; width:48%; background:${accent}; border-radius:2px; margin-bottom:8px;"></div>
            <div style="height:3px; width:95%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
            <div style="height:3px; width:80%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:7px;"></div>
            <div style="height:3px; width:90%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
            <div style="height:3px; width:64%; background:${ink}; opacity:0.2; border-radius:2px;"></div>
          </div>
          <div style="background:${accent}; opacity:0.92; padding:8px 6px; display:flex; flex-direction:column; gap:5px;">
            <div style="height:4px; width:80%; background:#fff; opacity:0.9; border-radius:2px;"></div>
            <div style="height:3px; width:65%; background:#fff; opacity:0.6; border-radius:2px;"></div>
            <div style="height:3px; width:75%; background:#fff; opacity:0.5; border-radius:2px; margin-top:6px;"></div>
            <div style="height:3px; width:60%; background:#fff; opacity:0.5; border-radius:2px;"></div>
          </div>
        </div>`;
    case "banner":
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; padding:0; overflow:hidden;">
          <div style="background:${accent}; padding:10px 10px 8px;">
            <div style="height:7px; width:60%; background:#fff; border-radius:2px; margin-bottom:4px;"></div>
            <div style="height:3px; width:42%; background:rgba(255,255,255,0.75); border-radius:2px;"></div>
          </div>
          <div style="padding:8px 10px;">
            <div style="height:4px; width:35%; background:${accent}; border-radius:2px; margin-bottom:5px;"></div>
            <div style="height:3px; width:95%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
            <div style="height:3px; width:85%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:8px;"></div>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
              <div style="height:28px; border:1px solid ${accent}; opacity:0.45; border-radius:4px;"></div>
              <div style="height:28px; border:1px solid ${accent}; opacity:0.45; border-radius:4px;"></div>
            </div>
          </div>
        </div>`;
    case "bento":
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; padding:8px; display:flex; flex-direction:column; gap:5px;">
          <div style="display:grid; grid-template-columns:2fr 1fr; gap:5px;">
            <div style="background:${accent}; border-radius:5px; padding:6px;">
              <div style="height:5px; width:70%; background:#fff; border-radius:2px; margin-bottom:3px;"></div>
              <div style="height:3px; width:45%; background:rgba(255,255,255,0.75); border-radius:2px;"></div>
            </div>
            <div style="border:1.5px solid ${accent}; border-radius:5px; padding:6px; opacity:0.75;">
              <div style="height:3px; width:70%; background:${accent}; border-radius:2px; margin-bottom:3px;"></div>
              <div style="height:3px; width:50%; background:${ink}; opacity:0.35; border-radius:2px;"></div>
            </div>
          </div>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:5px; flex:1;">
            <div style="border:1px solid rgba(100,116,139,0.35); border-radius:5px; padding:6px;">
              <div style="height:3px; width:50%; background:${accent}; border-radius:2px; margin-bottom:4px;"></div>
              <div style="height:3px; width:90%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
              <div style="height:3px; width:70%; background:${ink}; opacity:0.2; border-radius:2px;"></div>
            </div>
            <div style="border:1px solid rgba(100,116,139,0.35); border-radius:5px; padding:6px;">
              <div style="height:3px; width:50%; background:${accent}; border-radius:2px; margin-bottom:4px;"></div>
              <div style="height:3px; width:90%; background:${ink}; opacity:0.2; border-radius:2px; margin-bottom:3px;"></div>
              <div style="height:3px; width:65%; background:${ink}; opacity:0.2; border-radius:2px;"></div>
            </div>
          </div>
        </div>`;
    case "timeline":
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; padding:8px 10px;">
          <div style="height:6px; width:55%; background:${ink}; opacity:0.85; border-radius:2px; margin-bottom:3px;"></div>
          <div style="height:3px; width:38%; background:${accent}; border-radius:2px; margin-bottom:8px;"></div>
          <div style="position:relative; padding-left:14px; border-left:2px solid ${accent}; display:flex; flex-direction:column; gap:8px;">
            <div>
              <div style="position:absolute; left:-4px; top:1px; width:6px; height:6px; border-radius:50%; background:${accent};"></div>
              <div style="height:3px; width:82%; background:${ink}; opacity:0.3; border-radius:2px; margin-bottom:3px;"></div>
              <div style="height:3px; width:60%; background:${ink}; opacity:0.18; border-radius:2px;"></div>
            </div>
            <div>
              <div style="position:absolute; left:-4px; top:20px; width:6px; height:6px; border-radius:50%; background:${accent};"></div>
              <div style="height:3px; width:88%; background:${ink}; opacity:0.3; border-radius:2px; margin-bottom:3px;"></div>
              <div style="height:3px; width:66%; background:${ink}; opacity:0.18; border-radius:2px;"></div>
            </div>
            <div>
              <div style="position:absolute; left:-4px; top:39px; width:6px; height:6px; border-radius:50%; background:${accent};"></div>
              <div style="height:3px; width:74%; background:${ink}; opacity:0.3; border-radius:2px;"></div>
            </div>
          </div>
        </div>`;
    case "centered":
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; padding:10px; text-align:center;">
          <div style="height:6px; width:58%; background:${ink}; opacity:0.85; border-radius:2px; margin:0 auto 4px;"></div>
          <div style="height:3px; width:42%; background:${accent}; border-radius:2px; margin:0 auto 6px;"></div>
          <div style="height:2px; width:85%; background:${accent}; opacity:0.6; margin:0 auto 8px;"></div>
          <div style="height:3px; width:90%; background:${ink}; opacity:0.2; border-radius:2px; margin:0 auto 3px;"></div>
          <div style="height:3px; width:75%; background:${ink}; opacity:0.2; border-radius:2px; margin:0 auto 8px;"></div>
          <div style="height:3px; width:85%; background:${ink}; opacity:0.2; border-radius:2px; margin:0 auto 3px;"></div>
          <div style="height:3px; width:60%; background:${ink}; opacity:0.2; border-radius:2px; margin:0 auto;"></div>
        </div>`;
    case "metrics":
    default:
      return `
        <div class="mini-preview" style="background:${bg}; color:${ink}; padding:8px 10px;">
          <div style="height:6px; width:55%; background:${ink}; opacity:0.85; border-radius:2px; margin-bottom:3px;"></div>
          <div style="height:3px; width:40%; background:${accent}; border-radius:2px; margin-bottom:7px;"></div>
          <div style="display:grid; grid-template-columns:repeat(3, 1fr); gap:4px; margin-bottom:8px;">
            <div style="height:20px; background:${accent}; opacity:0.2; border-radius:4px;"></div>
            <div style="height:20px; background:${accent}; opacity:0.2; border-radius:4px;"></div>
            <div style="height:20px; background:${accent}; opacity:0.2; border-radius:4px;"></div>
          </div>
          <div style="height:3px; width:95%; background:${ink}; opacity:0.22; border-radius:2px; margin-bottom:3px;"></div>
          <div style="height:3px; width:80%; background:${ink}; opacity:0.22; border-radius:2px; margin-bottom:3px;"></div>
          <div style="height:3px; width:68%; background:${ink}; opacity:0.22; border-radius:2px;"></div>
        </div>`;
  }
}

const CV_TEMPLATES = [
  // ================= MODERN (5) =================
  {
    id: "tpl-modern-1",
    number: 1,
    name: "Split Slate",
    category: "Modern",
    bg: "#ffffff",
    accent: "#0f172a",
    ink: "#0f172a",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#0f172a", "#0f172a", "sidebar-left"),
    blocks: [
      { id: "m1-bg", type: "shape", shape: "rect", x: 0, y: 0, width: 256, height: 1123, color: "#0f172a", fill: "#0f172a", noFill: false, thickness: 0 },
      { id: "m1-av", type: "shape", shape: "circle", x: 78, y: 44, width: 100, height: 100, color: "#38bdf8", fill: "#1e293b", noFill: false, thickness: 3 },
      { id: "m1-n", type: "heading", x: 24, y: 164, width: 208, height: 42, fontSize: 22, color: "#ffffff", text: "Your Full Name" },
      { id: "m1-r", type: "text", x: 24, y: 206, width: 208, height: 42, fontSize: 12, color: "#38bdf8", text: "Product Designer & Builder" },
      { id: "m1-c", type: "text", x: 24, y: 264, width: 208, height: 96, fontSize: 12, color: "#cbd5e1", text: "you@email.com\n+91 98765 43210\nBengaluru, India\nlinkedin.com/in/you" },
      { id: "m1-sh", type: "heading", x: 24, y: 386, width: 208, height: 28, fontSize: 14, color: "#38bdf8", text: "CORE SKILLS" },
      { id: "m1-st", type: "text", x: 24, y: 418, width: 208, height: 170, fontSize: 12, color: "#e2e8f0", text: "• UI/UX Design\n• JavaScript & Python\n• Prototyping\n• Design Systems\n• Problem Solving" },
      { id: "m1-h1", type: "heading", x: 292, y: 48, width: 454, height: 32, fontSize: 18, color: "#0f172a", text: "PROFILE" },
      { id: "m1-d1", type: "divider", x: 292, y: 80, width: 454, height: 16, color: "#38bdf8", thickness: 3 },
      { id: "m1-p1", type: "text", x: 292, y: 102, width: 454, height: 86, fontSize: 13, color: "#334155", text: "Detail-focused builder creating fast, intuitive web tools and clean user experiences from idea to deployment." },
      { id: "m1-h2", type: "heading", x: 292, y: 206, width: 454, height: 32, fontSize: 18, color: "#0f172a", text: "EXPERIENCE" },
      { id: "m1-d2", type: "divider", x: 292, y: 238, width: 454, height: 16, color: "#38bdf8", thickness: 3 },
      { id: "m1-e1", type: "text", x: 292, y: 262, width: 454, height: 220, fontSize: 13, color: "#1e293b", text: "Lead Developer — Studio Labs (2024 – Present)\n• Shipped 5+ responsive web utilities used by thousands monthly.\n• Improved page load times by 45% through modular code.\n\nJunior Developer — BrightStack (2022 – 2024)\n• Built interactive dashboards and automated PDF reports.\n• Collaborated directly with clients to refine UI workflows." },
      { id: "m1-h3", type: "heading", x: 292, y: 510, width: 454, height: 32, fontSize: 18, color: "#0f172a", text: "EDUCATION" },
      { id: "m1-d3", type: "divider", x: 292, y: 542, width: 454, height: 16, color: "#38bdf8", thickness: 3 },
      { id: "m1-ed", type: "text", x: 292, y: 566, width: 454, height: 96, fontSize: 13, color: "#334155", text: "B.Tech in Computer Science — Example University (2021 – 2025)\nFocused on Software Engineering & Human-Computer Interaction." }
    ]
  },
  {
    id: "tpl-modern-2",
    number: 2,
    name: "Bento Pulse",
    category: "Modern",
    bg: "#f1f5f9",
    accent: "#2563eb",
    ink: "#0f172a",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#f1f5f9", "#2563eb", "#0f172a", "bento"),
    blocks: [
      { id: "m2-hc", type: "shape", shape: "round", x: 36, y: 36, width: 460, height: 120, color: "#2563eb", fill: "#2563eb", noFill: false, thickness: 0 },
      { id: "m2-n", type: "heading", x: 58, y: 56, width: 416, height: 42, fontSize: 28, color: "#ffffff", text: "Your Full Name" },
      { id: "m2-r", type: "text", x: 58, y: 102, width: 416, height: 34, fontSize: 14, color: "#dbeafe", text: "Full-Stack Developer • Open-Source Builder" },
      { id: "m2-cc", type: "shape", shape: "round", x: 514, y: 36, width: 244, height: 120, color: "#cbd5e1", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "m2-ct", type: "text", x: 534, y: 56, width: 204, height: 84, fontSize: 12, color: "#334155", text: "you@email.com\n+91 98765 43210\nBengaluru, India\ngithub.com/yourhandle" },
      { id: "m2-ec", type: "shape", shape: "round", x: 36, y: 176, width: 460, height: 380, color: "#cbd5e1", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "m2-eh", type: "heading", x: 58, y: 196, width: 416, height: 30, fontSize: 17, color: "#2563eb", text: "EXPERIENCE" },
      { id: "m2-et", type: "text", x: 58, y: 232, width: 416, height: 300, fontSize: 13, color: "#1e293b", text: "Software Engineer — TechFlow (2024 – Present)\n• Designed modular frontend architectures and API integrations.\n• Automated CI/CD pipelines across Cloudflare & Vercel.\n\nWeb Developer Intern — PixelCraft (2023 – 2024)\n• Built fast, mobile-first tools for internal design teams.\n• Reduced bug reports by 30% through systematic QA testing." },
      { id: "m2-sc", type: "shape", shape: "round", x: 514, y: 176, width: 244, height: 190, color: "#cbd5e1", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "m2-sh", type: "heading", x: 534, y: 196, width: 204, height: 28, fontSize: 16, color: "#2563eb", text: "SKILLS" },
      { id: "m2-st", type: "text", x: 534, y: 228, width: 204, height: 120, fontSize: 12, color: "#334155", text: "• HTML / CSS / JS\n• Python & FastAPI\n• Git & GitHub Actions\n• Cloudflare Workers\n• Responsive UI" },
      { id: "m2-edc", type: "shape", shape: "round", x: 514, y: 384, width: 244, height: 172, color: "#cbd5e1", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "m2-edh", type: "heading", x: 534, y: 404, width: 204, height: 28, fontSize: 16, color: "#2563eb", text: "EDUCATION" },
      { id: "m2-edt", type: "text", x: 534, y: 436, width: 204, height: 100, fontSize: 12, color: "#334155", text: "B.Tech Computer Science\nExample University\n2021 – 2025" }
    ]
  },
  {
    id: "tpl-modern-3",
    number: 3,
    name: "Cobalt Ribbon",
    category: "Modern",
    bg: "#ffffff",
    accent: "#1d4ed8",
    ink: "#111827",
    fontFamily: FONTS.humanist,
    previewHtml: makeMiniPreview("#ffffff", "#1d4ed8", "#111827", "banner"),
    blocks: [
      { id: "m3-bar", type: "shape", shape: "rect", x: 0, y: 0, width: 794, height: 132, color: "#1d4ed8", fill: "#1d4ed8", noFill: false, thickness: 0 },
      { id: "m3-n", type: "heading", x: 48, y: 34, width: 480, height: 44, fontSize: 32, color: "#ffffff", text: "Your Full Name" },
      { id: "m3-r", type: "text", x: 48, y: 80, width: 520, height: 30, fontSize: 14, color: "#bfdbfe", text: "Senior Product Analyst • you@email.com • Bengaluru, India" },
      { id: "m3-h1", type: "heading", x: 48, y: 166, width: 440, height: 30, fontSize: 17, color: "#1d4ed8", text: "WORK EXPERIENCE" },
      { id: "m3-e1", type: "text", x: 48, y: 202, width: 440, height: 240, fontSize: 13, color: "#1f2937", text: "Product Analyst — CloudScale (2024 – Present)\n• Led data-backed feature rollouts increasing retention by 18%.\n• Built executive KPI dashboards in Python and SQL.\n\nBusiness Analyst — RetailGrid (2022 – 2024)\n• Automated weekly reporting, saving 8 hours per week." },
      { id: "m3-box", type: "shape", shape: "round", x: 516, y: 166, width: 230, height: 220, color: "#bfdbfe", fill: "#eff6ff", noFill: false, thickness: 1 },
      { id: "m3-bh", type: "heading", x: 536, y: 184, width: 190, height: 26, fontSize: 15, color: "#1d4ed8", text: "KEY WINS" },
      { id: "m3-bt", type: "text", x: 536, y: 214, width: 190, height: 150, fontSize: 12, color: "#1e3a8a", text: "• +18% User Retention\n• 8 hrs/wk Saved\n• 12+ Dashboards Shipped\n• Top Performer 2025" },
      { id: "m3-h2", type: "heading", x: 48, y: 472, width: 698, height: 30, fontSize: 17, color: "#1d4ed8", text: "EDUCATION & TOOLS" },
      { id: "m3-d1", type: "divider", x: 48, y: 504, width: 698, height: 14, color: "#1d4ed8", thickness: 2 },
      { id: "m3-ed", type: "text", x: 48, y: 526, width: 698, height: 96, fontSize: 13, color: "#374151", text: "Bachelor of Technology — Example Institute (2021 – 2025)\nTools: SQL, Python, Excel, Tableau, Git, Figma" }
    ]
  },
  {
    id: "tpl-modern-4",
    number: 4,
    name: "Emerald Timeline",
    category: "Modern",
    bg: "#ffffff",
    accent: "#059669",
    ink: "#064e3b",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#059669", "#064e3b", "timeline"),
    blocks: [
      { id: "m4-n", type: "heading", x: 48, y: 40, width: 520, height: 42, fontSize: 30, color: "#064e3b", text: "Your Full Name" },
      { id: "m4-r", type: "text", x: 48, y: 86, width: 640, height: 28, fontSize: 13, color: "#059669", text: "Operations & Systems Specialist • you@email.com • +91 98765 43210" },
      { id: "m4-line", type: "shape", shape: "rect", x: 74, y: 150, width: 4, height: 390, color: "#059669", fill: "#059669", noFill: false, thickness: 0 },
      { id: "m4-dot1", type: "shape", shape: "circle", x: 67, y: 158, width: 18, height: 18, color: "#059669", fill: "#ffffff", noFill: false, thickness: 4 },
      { id: "m4-t1", type: "heading", x: 108, y: 152, width: 400, height: 28, fontSize: 17, color: "#059669", text: "2024 – Present  |  Operations Lead" },
      { id: "m4-b1", type: "text", x: 108, y: 184, width: 620, height: 96, fontSize: 13, color: "#1f2937", text: "Company Name — City\n• Streamlined onboarding and vendor management workflows.\n• Maintained 99.5% on-time delivery across cross-functional teams." },
      { id: "m4-dot2", type: "shape", shape: "circle", x: 67, y: 298, width: 18, height: 18, color: "#059669", fill: "#ffffff", noFill: false, thickness: 4 },
      { id: "m4-t2", type: "heading", x: 108, y: 292, width: 400, height: 28, fontSize: 17, color: "#059669", text: "2022 – 2024  |  Systems Coordinator" },
      { id: "m4-b2", type: "text", x: 108, y: 324, width: 620, height: 96, fontSize: 13, color: "#1f2937", text: "Previous Organization — City\n• Managed inventory databases, SOP documentation, and QA checks.\n• Reduced manual processing delays by 28%." },
      { id: "m4-dot3", type: "shape", shape: "circle", x: 67, y: 440, width: 18, height: 18, color: "#059669", fill: "#ffffff", noFill: false, thickness: 4 },
      { id: "m4-t3", type: "heading", x: 108, y: 434, width: 400, height: 28, fontSize: 17, color: "#059669", text: "2018 – 2022  |  Education" },
      { id: "m4-b3", type: "text", x: 108, y: 466, width: 620, height: 70, fontSize: 13, color: "#374151", text: "Degree / Major — University Name\nCore Skills: Project Tracking, Process Design, Excel, Python" }
    ]
  },
  {
    id: "tpl-modern-5",
    number: 5,
    name: "Metric Matrix",
    category: "Modern",
    bg: "#f8fafc",
    accent: "#0284c7",
    ink: "#0c4a6e",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#f8fafc", "#0284c7", "#0c4a6e", "metrics"),
    blocks: [
      { id: "m5-n", type: "heading", x: 48, y: 42, width: 460, height: 42, fontSize: 30, color: "#0c4a6e", text: "Your Full Name" },
      { id: "m5-r", type: "text", x: 48, y: 88, width: 520, height: 28, fontSize: 14, color: "#0284c7", text: "Growth & Analytics Specialist • you@email.com" },
      { id: "m5-k1", type: "shape", shape: "round", x: 48, y: 134, width: 218, height: 84, color: "#bae6fd", fill: "#e0f2fe", noFill: false, thickness: 1 },
      { id: "m5-kt1", type: "heading", x: 66, y: 148, width: 182, height: 30, fontSize: 24, color: "#0369a1", text: "3+ Years" },
      { id: "m5-ks1", type: "text", x: 66, y: 180, width: 182, height: 28, fontSize: 12, color: "#0c4a6e", text: "Product & Growth Exp." },
      { id: "m5-k2", type: "shape", shape: "round", x: 288, y: 134, width: 218, height: 84, color: "#bae6fd", fill: "#e0f2fe", noFill: false, thickness: 1 },
      { id: "m5-kt2", type: "heading", x: 306, y: 148, width: 182, height: 30, fontSize: 24, color: "#0369a1", text: "+42%" },
      { id: "m5-ks2", type: "text", x: 306, y: 180, width: 182, height: 28, fontSize: 12, color: "#0c4a6e", text: "Campaign Conversion" },
      { id: "m5-k3", type: "shape", shape: "round", x: 528, y: 134, width: 218, height: 84, color: "#bae6fd", fill: "#e0f2fe", noFill: false, thickness: 1 },
      { id: "m5-kt3", type: "heading", x: 546, y: 148, width: 182, height: 30, fontSize: 24, color: "#0369a1", text: "10+" },
      { id: "m5-ks3", type: "text", x: 546, y: 180, width: 182, height: 28, fontSize: 12, color: "#0c4a6e", text: "Web Apps Shipped" },
      { id: "m5-h1", type: "heading", x: 48, y: 246, width: 698, height: 30, fontSize: 17, color: "#0284c7", text: "EXPERIENCE" },
      { id: "m5-d1", type: "divider", x: 48, y: 278, width: 698, height: 14, color: "#0284c7", thickness: 2 },
      { id: "m5-e1", type: "text", x: 48, y: 300, width: 698, height: 210, fontSize: 13, color: "#1e293b", text: "Growth Engineer — NovaLabs (2024 – Present)\n• Launched landing page experiments lifting conversion by 42%.\n• Built automated analytics pipelines tracking funnel drop-offs.\n\nMarketing Analyst — PulseMedia (2022 – 2024)\n• Managed paid acquisition reporting across 6 digital channels." }
    ]
  },

  // ================= CLASSIC (5) =================
  {
    id: "tpl-classic-1",
    number: 6,
    name: "Harvard Serif",
    category: "Classic",
    bg: "#ffffff",
    accent: "#111827",
    ink: "#111827",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#ffffff", "#111827", "#111827", "centered"),
    blocks: [
      { id: "c1-n", type: "heading", x: 97, y: 42, width: 600, height: 42, fontSize: 30, color: "#111827", textAlign: "center", text: "YOUR FULL NAME" },
      { id: "c1-c", type: "text", x: 97, y: 86, width: 600, height: 28, fontSize: 13, color: "#374151", textAlign: "center", text: "City, Country  •  you@email.com  •  +91 98765 43210" },
      { id: "c1-d1", type: "divider", x: 48, y: 120, width: 698, height: 12, color: "#111827", thickness: 2 },
      { id: "c1-h1", type: "heading", x: 48, y: 146, width: 698, height: 28, fontSize: 16, color: "#111827", text: "EDUCATION" },
      { id: "c1-d2", type: "divider", x: 48, y: 174, width: 698, height: 10, color: "#111827", thickness: 1 },
      { id: "c1-ed", type: "text", x: 48, y: 192, width: 698, height: 84, fontSize: 13, color: "#1f2937", text: "University Name — Bachelor of Science in Computer Science (2021 – 2025)\nGPA: 3.8/4.0  |  Relevant Coursework: Algorithms, Databases, Web Systems" },
      { id: "c1-h2", type: "heading", x: 48, y: 292, width: 698, height: 28, fontSize: 16, color: "#111827", text: "EXPERIENCE" },
      { id: "c1-d3", type: "divider", x: 48, y: 320, width: 698, height: 10, color: "#111827", thickness: 1 },
      { id: "c1-e1", type: "text", x: 48, y: 338, width: 698, height: 210, fontSize: 13, color: "#1f2937", text: "Organization Name — Role Title (2024 – Present)\n• Led cross-functional project delivery on schedule and under budget.\n• Authored technical documentation adopted by 40+ team members.\n\nPrevious Organization — Analyst (2022 – 2024)\n• Conducted weekly audits and automated recurring spreadsheet workflows." },
      { id: "c1-h3", type: "heading", x: 48, y: 564, width: 698, height: 28, fontSize: 16, color: "#111827", text: "SKILLS" },
      { id: "m1-d4", type: "divider", x: 48, y: 592, width: 698, height: 10, color: "#111827", thickness: 1 },
      { id: "c1-sk", type: "text", x: 48, y: 610, width: 698, height: 60, fontSize: 13, color: "#1f2937", text: "Technical: Python, JavaScript, SQL, Git   |   Languages: English, Hindi, Kannada" }
    ]
  },
  {
    id: "tpl-classic-2",
    number: 7,
    name: "Oxford Double Rule",
    category: "Classic",
    bg: "#ffffff",
    accent: "#334155",
    ink: "#0f172a",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#ffffff", "#334155", "#0f172a", "sidebar-left"),
    blocks: [
      { id: "c2-border", type: "shape", shape: "rect", x: 24, y: 24, width: 746, height: 1075, color: "#334155", fill: "#ffffff", noFill: true, thickness: 2 },
      { id: "c2-n", type: "heading", x: 54, y: 54, width: 686, height: 42, fontSize: 28, color: "#0f172a", text: "Your Full Name" },
      { id: "c2-c", type: "text", x: 54, y: 98, width: 686, height: 26, fontSize: 13, color: "#475569", text: "Professional Title  |  you@email.com  |  City, Country" },
      { id: "c2-d1", type: "divider", x: 54, y: 132, width: 686, height: 12, color: "#334155", thickness: 3 },
      { id: "c2-l1", type: "heading", x: 54, y: 168, width: 170, height: 28, fontSize: 14, color: "#334155", text: "SUMMARY" },
      { id: "c2-r1", type: "text", x: 240, y: 168, width: 500, height: 86, fontSize: 13, color: "#1e293b", text: "Experienced professional known for reliability, structured execution, and clear stakeholder communication across fast-paced environments." },
      { id: "c2-l2", type: "heading", x: 54, y: 282, width: 170, height: 28, fontSize: 14, color: "#334155", text: "EXPERIENCE" },
      { id: "c2-r2", type: "text", x: 240, y: 282, width: 500, height: 210, fontSize: 13, color: "#1e293b", text: "Senior Associate — Firm Name (2023 – Present)\n• Oversaw key client accounts and quarterly performance reviews.\n• Introduced standardized reporting templates.\n\nAssociate — Company Name (2021 – 2023)\n• Assisted senior leadership with research, budgets, and scheduling." },
      { id: "c2-l3", type: "heading", x: 54, y: 520, width: 170, height: 28, fontSize: 14, color: "#334155", text: "EDUCATION" },
      { id: "c2-r3", type: "text", x: 240, y: 520, width: 500, height: 86, fontSize: 13, color: "#1e293b", text: "Bachelor's Degree — Institution Name (Year)\nHonors Graduate • Academic Scholarship Recipient" }
    ]
  },
  {
    id: "tpl-classic-3",
    number: 8,
    name: "Legal Ledger",
    category: "Classic",
    bg: "#f8fafc",
    accent: "#1e3a8a",
    ink: "#0f172a",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#f8fafc", "#1e3a8a", "#0f172a", "sidebar-left"),
    blocks: [
      { id: "c3-stripe", type: "shape", shape: "rect", x: 0, y: 0, width: 22, height: 1123, color: "#1e3a8a", fill: "#1e3a8a", noFill: false, thickness: 0 },
      { id: "c3-n", type: "heading", x: 56, y: 48, width: 670, height: 42, fontSize: 30, color: "#1e3a8a", text: "Your Full Name" },
      { id: "c3-c", type: "text", x: 56, y: 94, width: 670, height: 28, fontSize: 13, color: "#475569", text: "you@email.com  •  +91 98765 43210  •  Bengaluru, India" },
      { id: "c3-d1", type: "divider", x: 56, y: 128, width: 670, height: 12, color: "#1e3a8a", thickness: 2 },
      { id: "c3-h1", type: "heading", x: 56, y: 162, width: 670, height: 28, fontSize: 16, color: "#1e3a8a", text: "PROFESSIONAL EXPERIENCE" },
      { id: "c3-e1", type: "text", x: 56, y: 196, width: 670, height: 220, fontSize: 13, color: "#0f172a", text: "Role Title — Organization (2024 – Present)\n• Managed compliance documentation and stakeholder briefs.\n• Streamlined review cycles from 10 days to 4 days.\n\nPrevious Role — Organization (2022 – 2024)\n• Coordinated research, records, and executive correspondence." },
      { id: "c3-h2", type: "heading", x: 56, y: 446, width: 670, height: 28, fontSize: 16, color: "#1e3a8a", text: "EDUCATION & CREDENTIALS" },
      { id: "c3-ed", type: "text", x: 56, y: 480, width: 670, height: 110, fontSize: 13, color: "#334155", text: "Degree Name — University (Year)\nCertifications: Project Management, Data Analysis, Technical Writing" }
    ]
  },
  {
    id: "tpl-classic-4",
    number: 9,
    name: "Warm Ivory",
    category: "Classic",
    bg: "#fefce8",
    accent: "#92400e",
    ink: "#451a03",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#fefce8", "#92400e", "#451a03", "banner"),
    blocks: [
      { id: "c4-top", type: "shape", shape: "rect", x: 48, y: 36, width: 698, height: 96, color: "#92400e", fill: "#451a03", noFill: false, thickness: 0 },
      { id: "c4-n", type: "heading", x: 72, y: 56, width: 650, height: 36, fontSize: 28, color: "#fef3c7", text: "Your Full Name" },
      { id: "c4-c", type: "text", x: 72, y: 94, width: 650, height: 26, fontSize: 13, color: "#fde68a", text: "Role / Title  •  you@email.com  •  City, Country" },
      { id: "c4-h1", type: "heading", x: 48, y: 164, width: 698, height: 28, fontSize: 17, color: "#92400e", text: "Career Overview" },
      { id: "c4-d1", type: "divider", x: 48, y: 194, width: 698, height: 12, color: "#92400e", thickness: 1 },
      { id: "c4-p1", type: "text", x: 48, y: 214, width: 698, height: 80, fontSize: 13, color: "#451a03", text: "Dedicated specialist with a strong track record in team leadership, clear communication, and delivering high-quality work consistently." },
      { id: "c4-h2", type: "heading", x: 48, y: 314, width: 698, height: 28, fontSize: 17, color: "#92400e", text: "Experience & Education" },
      { id: "c4-d2", type: "divider", x: 48, y: 344, width: 698, height: 12, color: "#92400e", thickness: 1 },
      { id: "c4-e1", type: "text", x: 48, y: 364, width: 698, height: 210, fontSize: 13, color: "#451a03", text: "Manager — Organization Name (2023 – Present)\n• Directed daily operations and mentor programs for junior staff.\n\nDegree — University Name (2019 – 2023)\n• Graduated with distinction in core field." }
    ]
  },
  {
    id: "tpl-classic-5",
    number: 10,
    name: "Traditional Right Rail",
    category: "Classic",
    bg: "#ffffff",
    accent: "#475569",
    ink: "#0f172a",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#ffffff", "#475569", "#0f172a", "sidebar-right"),
    blocks: [
      { id: "c5-rail", type: "shape", shape: "rect", x: 540, y: 0, width: 254, height: 1123, color: "#cbd5e1", fill: "#f1f5f9", noFill: false, thickness: 0 },
      { id: "c5-n", type: "heading", x: 48, y: 46, width: 460, height: 42, fontSize: 30, color: "#0f172a", text: "Your Full Name" },
      { id: "c5-r", type: "text", x: 48, y: 92, width: 460, height: 28, fontSize: 14, color: "#475569", text: "Title / Specialization" },
      { id: "c5-h1", type: "heading", x: 48, y: 154, width: 460, height: 28, fontSize: 16, color: "#0f172a", text: "EXPERIENCE" },
      { id: "c5-d1", type: "divider", x: 48, y: 184, width: 460, height: 10, color: "#475569", thickness: 1 },
      { id: "c5-e1", type: "text", x: 48, y: 204, width: 460, height: 250, fontSize: 13, color: "#1e293b", text: "Current Role — Company (2024 – Present)\n• Delivered reliable project milestones with zero defects.\n• Improved internal documentation clarity.\n\nPrevious Role — Organization (2022 – 2024)\n• Supported client onboarding and routine analytics." },
      { id: "c5-rh1", type: "heading", x: 564, y: 54, width: 206, height: 26, fontSize: 14, color: "#0f172a", text: "CONTACT" },
      { id: "c5-rc1", type: "text", x: 564, y: 86, width: 206, height: 96, fontSize: 12, color: "#334155", text: "you@email.com\n+91 98765 43210\nBengaluru, India" },
      { id: "c5-rh2", type: "heading", x: 564, y: 210, width: 206, height: 26, fontSize: 14, color: "#0f172a", text: "SOFTWARE" },
      { id: "c5-rc2", type: "text", x: 564, y: 242, width: 206, height: 140, fontSize: 12, color: "#334155", text: "• Microsoft Office\n• Google Workspace\n• Notion & Slack\n• HTML & Python" }
    ]
  },

  // ================= MINIMAL (5) =================
  {
    id: "tpl-minimal-1",
    number: 11,
    name: "Airy Swiss",
    category: "Minimal",
    bg: "#ffffff",
    accent: "#111827",
    ink: "#111827",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#111827", "#111827", "metrics"),
    blocks: [
      { id: "mn1-n", type: "heading", x: 64, y: 60, width: 520, height: 48, fontSize: 34, color: "#111827", text: "Your Full Name" },
      { id: "mn1-c", type: "text", x: 64, y: 114, width: 620, height: 28, fontSize: 13, color: "#6b7280", text: "Role  —  you@email.com  —  City, Country" },
      { id: "mn1-d1", type: "divider", x: 64, y: 162, width: 666, height: 12, color: "#e5e7eb", thickness: 1 },
      { id: "mn1-h1", type: "heading", x: 64, y: 196, width: 220, height: 26, fontSize: 13, color: "#6b7280", text: "EXPERIENCE" },
      { id: "mn1-e1", type: "text", x: 64, y: 230, width: 666, height: 200, fontSize: 14, color: "#111827", text: "Product Designer — Minimal Co. (2024 – Present)\nSimplified core checkout flows and improved mobile usability.\n\nUI Designer — Craft Studio (2022 – 2024)\nDesigned component libraries and interactive prototypes." },
      { id: "mn1-d2", type: "divider", x: 64, y: 452, width: 666, height: 12, color: "#e5e7eb", thickness: 1 },
      { id: "mn1-h2", type: "heading", x: 64, y: 486, width: 220, height: 26, fontSize: 13, color: "#6b7280", text: "EDUCATION" },
      { id: "mn1-ed", type: "text", x: 64, y: 520, width: 666, height: 70, fontSize: 14, color: "#374151", text: "B.Des / B.Tech — University Name (2021 – 2025)" }
    ]
  },
  {
    id: "tpl-minimal-2",
    number: 12,
    name: "Mono Dev",
    category: "Minimal",
    bg: "#fafafa",
    accent: "#18181b",
    ink: "#18181b",
    fontFamily: FONTS.mono,
    previewHtml: makeMiniPreview("#fafafa", "#18181b", "#18181b", "centered"),
    blocks: [
      { id: "mn2-n", type: "heading", x: 56, y: 50, width: 640, height: 40, fontSize: 26, color: "#18181b", text: "// YOUR FULL NAME" },
      { id: "mn2-c", type: "text", x: 56, y: 94, width: 640, height: 28, fontSize: 12, color: "#52525b", text: "software_engineer | you@email.com | github.com/you" },
      { id: "mn2-d1", type: "divider", x: 56, y: 132, width: 680, height: 12, color: "#18181b", thickness: 2 },
      { id: "mn2-h1", type: "heading", x: 56, y: 162, width: 680, height: 26, fontSize: 15, color: "#18181b", text: "01. STACK & SKILLS" },
      { id: "mn2-s1", type: "text", x: 56, y: 192, width: 680, height: 64, fontSize: 12, color: "#27272a", text: "Languages: Python, JavaScript, HTML/CSS, SQL\nInfra: Git, Cloudflare Workers, Vercel, Render" },
      { id: "mn2-h2", type: "heading", x: 56, y: 278, width: 680, height: 26, fontSize: 15, color: "#18181b", text: "02. PROJECTS & EXPERIENCE" },
      { id: "mn2-e1", type: "text", x: 56, y: 308, width: 680, height: 220, fontSize: 12, color: "#27272a", text: "> Open-Source CV Studio (2025)\n  Zero-backend drag & drop resume builder in pure JS.\n\n> Automation Bot Suite (2024)\n  Python/Pyrogram media pipeline with async queues." }
    ]
  },
  {
    id: "tpl-minimal-3",
    number: 13,
    name: "Soft Whisper",
    category: "Minimal",
    bg: "#f8fafc",
    accent: "#64748b",
    ink: "#1e293b",
    fontFamily: FONTS.humanist,
    previewHtml: makeMiniPreview("#f8fafc", "#64748b", "#1e293b", "bento"),
    blocks: [
      { id: "mn3-card1", type: "shape", shape: "round", x: 48, y: 40, width: 698, height: 112, color: "#e2e8f0", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "mn3-n", type: "heading", x: 74, y: 62, width: 640, height: 38, fontSize: 28, color: "#1e293b", text: "Your Full Name" },
      { id: "mn3-c", type: "text", x: 74, y: 104, width: 640, height: 28, fontSize: 13, color: "#64748b", text: "Role / Title  •  you@email.com  •  City, Country" },
      { id: "mn3-card2", type: "shape", shape: "round", x: 48, y: 174, width: 698, height: 280, color: "#e2e8f0", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "mn3-h1", type: "heading", x: 74, y: 196, width: 640, height: 28, fontSize: 16, color: "#334155", text: "Experience" },
      { id: "mn3-e1", type: "text", x: 74, y: 232, width: 640, height: 190, fontSize: 13, color: "#475569", text: "Position Title — Company (2024 – Present)\n• Focused on calm, uncluttered product execution.\n• Collaborated cleanly with engineering and design.\n\nPrevious Position — Company (2022 – 2024)\n• Delivered documentation and daily operational support." }
    ]
  },
  {
    id: "tpl-minimal-4",
    number: 14,
    name: "Dot Grid Clean",
    category: "Minimal",
    bg: "#ffffff",
    accent: "#0d9488",
    ink: "#134e4a",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#0d9488", "#134e4a", "timeline"),
    blocks: [
      { id: "mn4-dot", type: "shape", shape: "circle", x: 48, y: 48, width: 22, height: 22, color: "#0d9488", fill: "#0d9488", noFill: false, thickness: 0 },
      { id: "mn4-n", type: "heading", x: 84, y: 42, width: 520, height: 38, fontSize: 28, color: "#134e4a", text: "Your Full Name" },
      { id: "mn4-c", type: "text", x: 84, y: 84, width: 560, height: 26, fontSize: 13, color: "#0d9488", text: "you@email.com  •  City, Country  •  Portfolio" },
      { id: "mn4-h1", type: "heading", x: 48, y: 146, width: 698, height: 26, fontSize: 15, color: "#0d9488", text: "EXPERIENCE" },
      { id: "mn4-e1", type: "text", x: 48, y: 180, width: 698, height: 210, fontSize: 13, color: "#1f2937", text: "Role — Company (2024 – Present)\n• Clean execution of core product features.\n• Coordinated releases with zero downtime.\n\nEarlier Role — Organization (2022 – 2024)\n• Built internal guides and user onboarding docs." }
    ]
  },
  {
    id: "tpl-minimal-5",
    number: 15,
    name: "Hairline Center",
    category: "Minimal",
    bg: "#ffffff",
    accent: "#3f3f46",
    ink: "#18181b",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#3f3f46", "#18181b", "centered"),
    blocks: [
      { id: "mn5-n", type: "heading", x: 97, y: 56, width: 600, height: 42, fontSize: 28, color: "#18181b", textAlign: "center", text: "Your Full Name" },
      { id: "mn5-r", type: "text", x: 97, y: 102, width: 600, height: 26, fontSize: 13, color: "#71717a", textAlign: "center", text: "you@email.com  |  Bengaluru, India" },
      { id: "mn5-d1", type: "divider", x: 247, y: 138, width: 300, height: 10, color: "#3f3f46", thickness: 1 },
      { id: "mn5-h1", type: "heading", x: 80, y: 174, width: 634, height: 26, fontSize: 14, color: "#3f3f46", textAlign: "center", text: "SELECTED EXPERIENCE" },
      { id: "mn5-e1", type: "text", x: 80, y: 210, width: 634, height: 200, fontSize: 13, color: "#27272a", textAlign: "center", text: "Title — Company (2024 – Present)\nDelivered measurable results with minimal complexity.\n\nPrevious Title — Organization (2022 – 2024)\nSupported core operations and stakeholder reporting." }
    ]
  },

  // ================= EXECUTIVE (5) =================
  {
    id: "tpl-exec-1",
    number: 16,
    name: "Midnight Boardroom",
    category: "Executive",
    bg: "#ffffff",
    accent: "#1e293b",
    ink: "#0f172a",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#ffffff", "#1e293b", "#0f172a", "banner"),
    blocks: [
      { id: "ex1-bar", type: "shape", shape: "rect", x: 0, y: 0, width: 794, height: 146, color: "#1e293b", fill: "#1e293b", noFill: false, thickness: 0 },
      { id: "ex1-n", type: "heading", x: 52, y: 40, width: 580, height: 44, fontSize: 32, color: "#f8fafc", text: "Your Full Name" },
      { id: "ex1-r", type: "text", x: 52, y: 88, width: 620, height: 30, fontSize: 14, color: "#fbbf24", text: "EXECUTIVE DIRECTOR  •  STRATEGY & OPERATIONS" },
      { id: "ex1-d0", type: "divider", x: 0, y: 146, width: 794, height: 8, color: "#d97706", thickness: 4 },
      { id: "ex1-h1", type: "heading", x: 52, y: 184, width: 690, height: 30, fontSize: 17, color: "#1e293b", text: "EXECUTIVE SUMMARY" },
      { id: "ex1-p1", type: "text", x: 52, y: 218, width: 690, height: 86, fontSize: 13, color: "#334155", text: "Strategic leader with 10+ years driving revenue expansion, operational turnarounds, and high-performing cross-border teams." },
      { id: "ex1-h2", type: "heading", x: 52, y: 324, width: 690, height: 30, fontSize: 17, color: "#1e293b", text: "LEADERSHIP EXPERIENCE" },
      { id: "ex1-d1", type: "divider", x: 52, y: 356, width: 690, height: 10, color: "#cbd5e1", thickness: 1 },
      { id: "ex1-e1", type: "text", x: 52, y: 376, width: 690, height: 220, fontSize: 13, color: "#0f172a", text: "VP of Operations — Global Enterprise (2022 – Present)\n• Scaled regional P&L from $8M to $19M in 24 months.\n• Led a 60-person multi-site organization with 94% retention.\n\nDirector of Strategy — Apex Corp (2018 – 2022)\n• Delivered cost optimization initiatives saving $1.4M annually." }
    ]
  },
  {
    id: "tpl-exec-2",
    number: 17,
    name: "Gold Pillar",
    category: "Executive",
    bg: "#fffbeb",
    accent: "#b45309",
    ink: "#1c1917",
    fontFamily: FONTS.serif,
    previewHtml: makeMiniPreview("#fffbeb", "#b45309", "#1c1917", "sidebar-left"),
    blocks: [
      { id: "ex2-sb", type: "shape", shape: "rect", x: 0, y: 0, width: 240, height: 1123, color: "#b45309", fill: "#fef3c7", noFill: false, thickness: 0 },
      { id: "ex2-n", type: "heading", x: 26, y: 48, width: 190, height: 64, fontSize: 22, color: "#78350f", text: "Your Full\nName" },
      { id: "ex2-c", type: "text", x: 26, y: 128, width: 190, height: 90, fontSize: 12, color: "#451a03", text: "you@email.com\n+91 98765 43210\nBengaluru, India" },
      { id: "ex2-sh", type: "heading", x: 26, y: 246, width: 190, height: 26, fontSize: 13, color: "#b45309", text: "COMPETENCIES" },
      { id: "ex2-st", type: "text", x: 26, y: 278, width: 190, height: 150, fontSize: 12, color: "#451a03", text: "• P&L Management\n• Board Reporting\n• M&A Integration\n• Talent Development" },
      { id: "ex2-h1", type: "heading", x: 276, y: 52, width: 470, height: 30, fontSize: 18, color: "#b45309", text: "CAREER HIGHLIGHTS" },
      { id: "ex2-d1", type: "divider", x: 276, y: 84, width: 470, height: 12, color: "#b45309", thickness: 2 },
      { id: "ex2-e1", type: "text", x: 276, y: 108, width: 470, height: 260, fontSize: 13, color: "#1c1917", text: "General Manager — Enterprise Group (2021 – Present)\n• Expanded market share by 14 points across key territories.\n• Built leadership bench reducing turnover by 35%.\n\nRegional Head — Prime Solutions (2017 – 2021)\n• Launched 3 new business lines exceeding Year-1 targets." }
    ]
  },
  {
    id: "tpl-exec-3",
    number: 18,
    name: "Burgundy Brief",
    category: "Executive",
    bg: "#ffffff",
    accent: "#881337",
    ink: "#1c1917",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#881337", "#1c1917", "metrics"),
    blocks: [
      { id: "ex3-n", type: "heading", x: 48, y: 44, width: 520, height: 42, fontSize: 30, color: "#881337", text: "Your Full Name" },
      { id: "ex3-r", type: "text", x: 48, y: 88, width: 560, height: 28, fontSize: 14, color: "#4c0519", text: "Senior Program Manager • PMP Certified • you@email.com" },
      { id: "ex3-d1", type: "divider", x: 48, y: 124, width: 698, height: 12, color: "#881337", thickness: 2 },
      { id: "ex3-m1", type: "shape", shape: "round", x: 48, y: 150, width: 340, height: 74, color: "#fecdd3", fill: "#fff1f2", noFill: false, thickness: 1 },
      { id: "ex3-mt1", type: "text", x: 66, y: 164, width: 304, height: 48, fontSize: 13, color: "#881337", text: "$12M+ Budget Delivered\nOn-time across 8 strategic programs" },
      { id: "ex3-m2", type: "shape", shape: "round", x: 406, y: 150, width: 340, height: 74, color: "#fecdd3", fill: "#fff1f2", noFill: false, thickness: 1 },
      { id: "ex3-mt2", type: "text", x: 424, y: 164, width: 304, height: 48, fontSize: 13, color: "#881337", text: "45+ Team Members Led\nAcross engineering, ops & finance" },
      { id: "ex3-h1", type: "heading", x: 48, y: 254, width: 698, height: 28, fontSize: 17, color: "#881337", text: "EXPERIENCE" },
      { id: "ex3-e1", type: "text", x: 48, y: 288, width: 698, height: 220, fontSize: 13, color: "#1c1917", text: "Principal Program Manager — Meridian Tech (2022 – Present)\n• Coordinated global platform migration with zero customer outage.\n\nSenior PM — FinCore Systems (2019 – 2022)\n• Reduced release cycle duration from 6 weeks to 2 weeks." }
    ]
  },
  {
    id: "tpl-exec-4",
    number: 19,
    name: "Teal Director",
    category: "Executive",
    bg: "#f0fdfa",
    accent: "#0f766e",
    ink: "#134e4a",
    fontFamily: FONTS.humanist,
    previewHtml: makeMiniPreview("#f0fdfa", "#0f766e", "#134e4a", "timeline"),
    blocks: [
      { id: "ex4-n", type: "heading", x: 48, y: 42, width: 520, height: 42, fontSize: 30, color: "#134e4a", text: "Your Full Name" },
      { id: "ex4-r", type: "text", x: 48, y: 88, width: 560, height: 28, fontSize: 14, color: "#0f766e", text: "Director of Product • you@email.com • Bengaluru, India" },
      { id: "ex4-b1", type: "shape", shape: "rect", x: 48, y: 142, width: 6, height: 110, color: "#0f766e", fill: "#0f766e", noFill: false, thickness: 0 },
      { id: "ex4-e1", type: "text", x: 70, y: 142, width: 660, height: 110, fontSize: 13, color: "#134e4a", text: "Director of Product — WaveLabs (2023 – Present)\n• Owned product roadmap for B2B SaaS serving 400+ enterprise clients.\n• Increased annual recurring revenue by 38% year-over-year." },
      { id: "ex4-b2", type: "shape", shape: "rect", x: 48, y: 278, width: 6, height: 110, color: "#0f766e", fill: "#0f766e", noFill: false, thickness: 0 },
      { id: "ex4-e2", type: "text", x: 70, y: 278, width: 660, height: 110, fontSize: 13, color: "#134e4a", text: "Head of Product — ScaleUp Inc. (2019 – 2023)\n• Built and mentored a team of 12 product managers & designers.\n• Launched mobile companion app with 4.8★ user rating." }
    ]
  },
  {
    id: "tpl-exec-5",
    number: 20,
    name: "Graphite Summary",
    category: "Executive",
    bg: "#ffffff",
    accent: "#334155",
    ink: "#0f172a",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#ffffff", "#334155", "#0f172a", "bento"),
    blocks: [
      { id: "ex5-n", type: "heading", x: 48, y: 42, width: 520, height: 42, fontSize: 30, color: "#0f172a", text: "Your Full Name" },
      { id: "ex5-c", type: "text", x: 48, y: 88, width: 620, height: 26, fontSize: 13, color: "#475569", text: "Chief of Staff  •  you@email.com  •  +91 98765 43210" },
      { id: "ex5-sum", type: "shape", shape: "rect", x: 48, y: 132, width: 698, height: 96, color: "#334155", fill: "#f1f5f9", noFill: false, thickness: 1 },
      { id: "ex5-st", type: "text", x: 68, y: 150, width: 658, height: 64, fontSize: 13, color: "#1e293b", text: "Executive operator aligning C-suite priorities, quarterly OKRs, and high-impact initiatives across fast-scaling technology organizations." },
      { id: "ex5-h1", type: "heading", x: 48, y: 256, width: 698, height: 28, fontSize: 16, color: "#0f172a", text: "PROFESSIONAL TRACK RECORD" },
      { id: "ex5-e1", type: "text", x: 48, y: 290, width: 698, height: 210, fontSize: 13, color: "#334155", text: "Chief of Staff — Horizon AI (2023 – Present)\n• Prepared Series B board decks and investor updates.\n\nSenior Strategy Lead — CoreVentures (2020 – 2023)\n• Spearheaded market expansion into 3 new APAC regions." }
    ]
  },

  // ================= CREATIVE (5) =================
  {
    id: "tpl-creative-1",
    number: 21,
    name: "Magenta Studio",
    category: "Creative",
    bg: "#fdf2f8",
    accent: "#be185d",
    ink: "#500724",
    fontFamily: FONTS.humanist,
    previewHtml: makeMiniPreview("#fdf2f8", "#be185d", "#500724", "banner"),
    blocks: [
      { id: "cr1-bg", type: "shape", shape: "rect", x: 0, y: 0, width: 794, height: 150, color: "#be185d", fill: "#be185d", noFill: false, thickness: 0 },
      { id: "cr1-cir", type: "shape", shape: "circle", x: 620, y: -30, width: 190, height: 190, color: "#f472b6", fill: "#db2777", noFill: false, thickness: 0 },
      { id: "cr1-n", type: "heading", x: 48, y: 40, width: 520, height: 48, fontSize: 34, color: "#ffffff", text: "Your Full Name" },
      { id: "cr1-r", type: "text", x: 48, y: 92, width: 520, height: 30, fontSize: 14, color: "#fce7f3", text: "Video Creator • Visual Designer • Storyteller" },
      { id: "cr1-c1", type: "shape", shape: "round", x: 48, y: 184, width: 224, height: 220, color: "#fbcfe8", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "cr1-ch1", type: "heading", x: 66, y: 202, width: 188, height: 26, fontSize: 15, color: "#be185d", text: "CREATIVE FOCUS" },
      { id: "cr1-ct1", type: "text", x: 66, y: 234, width: 188, height: 150, fontSize: 12, color: "#831843", text: "• AI Video Reels\n• Color Grading\n• Visual Compositing\n• Brand Identity\n• Storyboarding" },
      { id: "cr1-c2", type: "shape", shape: "round", x: 292, y: 184, width: 454, height: 320, color: "#fbcfe8", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "cr1-ch2", type: "heading", x: 314, y: 202, width: 410, height: 26, fontSize: 16, color: "#be185d", text: "EXPERIENCE & PROJECTS" },
      { id: "cr1-ct2", type: "text", x: 314, y: 234, width: 410, height: 250, fontSize: 13, color: "#500724", text: "Digital Creator — Independent (2024 – Present)\n• Produced high-engagement short-form video reels & AI edits.\n• Built cinematic color-grading presets and visual workflows.\n\nContent Designer — Studio Nine (2022 – 2024)\n• Designed social campaigns, thumbnails, and pitch decks." }
    ]
  },
  {
    id: "tpl-creative-2",
    number: 22,
    name: "Coral Bento",
    category: "Creative",
    bg: "#fff7ed",
    accent: "#ea580c",
    ink: "#431407",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#fff7ed", "#ea580c", "#431407", "bento"),
    blocks: [
      { id: "cr2-hc", type: "shape", shape: "round", x: 36, y: 36, width: 722, height: 112, color: "#ea580c", fill: "#ea580c", noFill: false, thickness: 0 },
      { id: "cr2-n", type: "heading", x: 64, y: 56, width: 640, height: 42, fontSize: 32, color: "#ffffff", text: "Your Full Name" },
      { id: "cr2-r", type: "text", x: 64, y: 102, width: 640, height: 28, fontSize: 14, color: "#ffedd5", text: "Creative Technologist • you@email.com • Instagram / Portfolio" },
      { id: "cr2-b1", type: "shape", shape: "round", x: 36, y: 168, width: 350, height: 220, color: "#fed7aa", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "cr2-t1", type: "text", x: 56, y: 188, width: 310, height: 180, fontSize: 13, color: "#431407", text: "EXPERIENCE\n\nCreative Lead — Spark Studio (2024 – Present)\n• Directed motion graphics & web prototypes.\n• Delivered 30+ campaign assets monthly." },
      { id: "cr2-b2", type: "shape", shape: "round", x: 406, y: 168, width: 352, height: 220, color: "#fed7aa", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "cr2-t2", type: "text", x: 426, y: 188, width: 312, height: 180, fontSize: 13, color: "#431407", text: "TOOLKIT\n\n• Figma & Canva\n• Premiere / After Effects\n• HTML / CSS / JavaScript\n• AI Image & Video Workflows" }
    ]
  },
  {
    id: "tpl-creative-3",
    number: 23,
    name: "Violet Split",
    category: "Creative",
    bg: "#f5f3ff",
    accent: "#6d28d9",
    ink: "#2e1065",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#f5f3ff", "#6d28d9", "#2e1065", "sidebar-left"),
    blocks: [
      { id: "cr3-sb", type: "shape", shape: "rect", x: 0, y: 0, width: 256, height: 1123, color: "#6d28d9", fill: "#4c1d95", noFill: false, thickness: 0 },
      { id: "cr3-n", type: "heading", x: 26, y: 60, width: 204, height: 70, fontSize: 24, color: "#ffffff", text: "Your\nFull Name" },
      { id: "cr3-r", type: "text", x: 26, y: 138, width: 204, height: 42, fontSize: 13, color: "#ddd6fe", text: "UI Artist & Frontend Creator" },
      { id: "cr3-sk", type: "text", x: 26, y: 220, width: 204, height: 160, fontSize: 12, color: "#ede9fe", text: "SKILLS\n• Visual Design\n• CSS Animation\n• Brand Systems\n• Rapid Prototyping" },
      { id: "cr3-h1", type: "heading", x: 292, y: 56, width: 454, height: 32, fontSize: 18, color: "#6d28d9", text: "SELECTED WORK" },
      { id: "cr3-e1", type: "text", x: 292, y: 98, width: 454, height: 240, fontSize: 13, color: "#2e1065", text: "Interactive Portfolio — Web (2025)\n• Built futuristic dark/light UI with responsive micro-interactions.\n\nBrand Refresh — Local Collective (2024)\n• Created logo marks, typography guide, and social kit." }
    ]
  },
  {
    id: "tpl-creative-4",
    number: 24,
    name: "Ocean Wave",
    category: "Creative",
    bg: "#ecfeff",
    accent: "#0891b2",
    ink: "#164e63",
    fontFamily: FONTS.humanist,
    previewHtml: makeMiniPreview("#ecfeff", "#0891b2", "#164e63", "timeline"),
    blocks: [
      { id: "cr4-n", type: "heading", x: 48, y: 42, width: 520, height: 42, fontSize: 32, color: "#0891b2", text: "Your Full Name" },
      { id: "cr4-r", type: "text", x: 48, y: 90, width: 560, height: 26, fontSize: 14, color: "#155e75", text: "Travel Photographer • Content Creator • you@email.com" },
      { id: "cr4-c1", type: "shape", shape: "round", x: 48, y: 146, width: 698, height: 118, color: "#a5f3fc", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "cr4-t1", type: "text", x: 70, y: 164, width: 654, height: 84, fontSize: 13, color: "#164e63", text: "ABOUT ME\nVisual storyteller focused on underwater photography, travel reels, and clean digital editing." },
      { id: "cr4-c2", type: "shape", shape: "round", x: 48, y: 286, width: 698, height: 200, color: "#a5f3fc", fill: "#ffffff", noFill: false, thickness: 1 },
      { id: "cr4-t2", type: "text", x: 70, y: 304, width: 654, height: 160, fontSize: 13, color: "#164e63", text: "HIGHLIGHTS\n• Produced travel vlogs & underwater color-graded galleries.\n• Built custom editing templates for social media campaigns." }
    ]
  },
  {
    id: "tpl-creative-5",
    number: 25,
    name: "Neon Dark",
    category: "Creative",
    bg: "#0f172a",
    accent: "#38bdf8",
    ink: "#f8fafc",
    fontFamily: FONTS.sans,
    previewHtml: makeMiniPreview("#0f172a", "#38bdf8", "#f8fafc", "bento"),
    blocks: [
      { id: "cr5-bg", type: "shape", shape: "rect", x: 0, y: 0, width: 794, height: 1123, color: "#0f172a", fill: "#0f172a", noFill: false, thickness: 0 },
      { id: "cr5-n", type: "heading", x: 48, y: 46, width: 560, height: 44, fontSize: 32, color: "#38bdf8", text: "Your Full Name" },
      { id: "cr5-r", type: "text", x: 48, y: 94, width: 560, height: 28, fontSize: 14, color: "#94a3b8", text: "AI Creator • Developer • you@email.com" },
      { id: "cr5-c1", type: "shape", shape: "round", x: 48, y: 148, width: 698, height: 210, color: "#1e293b", fill: "#1e293b", noFill: false, thickness: 1 },
      { id: "cr5-h1", type: "heading", x: 72, y: 168, width: 650, height: 28, fontSize: 16, color: "#38bdf8", text: "EXPERIENCE & BUILDS" },
      { id: "cr5-e1", type: "text", x: 72, y: 204, width: 650, height: 140, fontSize: 13, color: "#e2e8f0", text: "Independent Builder (2024 – Present)\n• Shipped free web tools hosted on Vercel, GitHub, and Cloudflare.\n• Created futuristic interfaces paired with Python backends." },
      { id: "cr5-c2", type: "shape", shape: "round", x: 48, y: 380, width: 698, height: 140, color: "#1e293b", fill: "#1e293b", noFill: false, thickness: 1 },
      { id: "cr5-s1", type: "text", x: 72, y: 404, width: 650, height: 96, fontSize: 13, color: "#cbd5e1", text: "SKILLS\nPython • HTML/CSS/JS • Cloudflare Workers • Render • AI Video & Editing" }
    ]
  }
];
