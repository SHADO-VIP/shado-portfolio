const projects = {
  iranLeaders: {
    title: "Iran’s Leadership Under Attack",
    file: "./assets/iran-leaders.mp4",
    poster: "./assets/iran-leaders.webp",
    portrait: true
  },
  iranWar: {
    title: "The Iran Strikes",
    file: "./assets/iran-war.mp4",
    poster: "./assets/iran-war.webp",
    portrait: true
  },
  billionaires: {
    title: "Billionaire Bunkers",
    file: "./assets/billionaires.mp4",
    poster: "./assets/billionaires.webp",
    portrait: true
  },
  world2027: {
    title: "What Experts Expect in 2027",
    file: "./assets/world-2027.mp4",
    poster: "./assets/world-2027.webp",
    portrait: true
  },
  cuba: {
    title: "After Venezuela and Iran, Is Cuba Next?",
    file: "./assets/cuba.mp4",
    poster: "./assets/cuba.webp",
    portrait: true
  },
  cashAi: {
    title: "Why Keep Cash in the Age of AI?",
    file: "./assets/cash-ai.mp4",
    poster: "./assets/cash-ai.webp",
    portrait: true
  },
  mersChina: {
    title: "A Mysterious Virus in China?",
    file: "./assets/mers-china.mp4",
    poster: "./assets/mers-china.webp",
    portrait: true
  },
  iranNvidia: {
    title: "NVIDIA Chips in Iranian Drones?",
    file: "./assets/iran-nvidia.mp4",
    poster: "./assets/iran-nvidia.webp",
    portrait: true
  },
  messiTevez: {
    title: "Messi at Tévez’s Farewell",
    file: "./assets/messi-tevez.mp4",
    poster: "./assets/messi-tevez.webp",
    portrait: true
  },
  aiWedding: {
    title: "An AI Wedding",
    file: "./assets/ai-wedding.mp4",
    poster: "./assets/ai-wedding.webp",
    portrait: true
  },
  epsteinFiles: {
    title: "The Epstein Files: A New Chapter",
    file: "./assets/epstein-files.mp4",
    poster: "./assets/epstein-files.webp",
    portrait: true
  },
  homeRobots: {
    title: "2027: Will Robots Become Part of the Family?",
    file: "./assets/home-robots.mp4",
    poster: "./assets/home-robots.webp",
    portrait: true
  },
  aiChernobyl: {
    title: "Could AI Have a Chernobyl Moment?",
    file: "./assets/ai-chernobyl.mp4",
    poster: "./assets/ai-chernobyl.webp",
    portrait: true
  },
  quoteCard: {
    title: "Editorial Quote Card Generator",
    file: "./assets/quote-card.mp4",
    poster: "./assets/quote-card.webp",
    watch: "https://youtu.be/d0KsnsxLgJY",
    landscape: true
  },
  flagDay: {
    title: "The Shot We Continue · UAE Flag Day",
    file: "./assets/flag-day.mp4",
    poster: "./assets/flag-day.webp",
    landscape: true
  },
  verifact: {
    title: "VeriFact AI",
    file: "./assets/verifact.mp4",
    problem: "Text, images, and videos can circulate without enough context to assess them.",
    build: "I built a bilingual interface and a Node.js and Express backend that uses Gemini to return structured assessments, confidence scores, evidence summaries, and verification notes.",
    repository: "https://github.com/SHADO-VIP/verifact-ai",
    link: "https://verifact-ai-xhn5.vercel.app/",
    linkText: "Try VeriFact AI"
  },
  newsroom: {
    title: "Future Pressroom AI",
    embed: "https://www.youtube-nocookie.com/embed/MxtuiIOw4XE",
    watch: "https://www.youtube.com/watch?v=MxtuiIOw4XE",
    problem: "Manually searching multiple sources for news, events, and reports was time-consuming and made it difficult to keep up with developments and gather editorial material.",
    build: "I developed a newsroom system that collects and classifies news, supports verification, and writes drafts for human editorial review. It uses five AI agents alongside a supervising AI agent that monitors the workflow. The project also includes a platform for publishing news and reports, and a mobile app.",
    repository: "https://github.com/SHADO-VIP/future-pressroom-ai",
    mobileApp: "https://github.com/SHADO-VIP/future-pressroom-app",
    link: "https://www.futurepressroom.com/",
    linkText: "Visit Future Pressroom"
  },
  fikra: {
    title: "FIKRA",
    file: "./assets/fikra.mp4",
    poster: "./assets/fikra.webp",
    problem: "A single campaign idea needs different formats, scripts, and messages for different platforms.",
    build: "I designed an Arabic-first AI skill that gathers the goal and audience, develops a campaign angle, and drafts platform-specific content. It can produce a quick set of posts or a fuller campaign with scripts, visual briefs, and a publishing plan."
  },
  promptDirector: {
    title: "Prompt Director",
    file: "./assets/prompt-director.mp4",
    poster: "./assets/prompt-director.webp",
    landscape: true,
    watch: "https://www.youtube.com/watch?v=BYxaHwBrBW0",
    videoIntro: "See how Prompt Director transforms simple ideas into structured, production-ready AI prompts through a clean and intuitive workflow.",
    problem: "One creative brief often needs several prompts for different production tools.",
    build: "I built a web app that takes an idea, a project type, and an output language, then uses Gemini to generate prompts for scripts, images, video, and voice. Each prompt can be copied directly from the app.",
    repository: "https://github.com/SHADO-VIP/prompt-director",
    link: "https://prompt-director.onrender.com/",
    linkText: "Try Prompt Director"
  },
  report: {
    title: "U.S. Midterms Report",
    file: "./assets/report.mp4",
    problem: "The U.S. midterm results need context about which offices were contested and what the vote means.",
    build: "I developed an Arabic script, produced the narration, and edited footage and graphics into a vertical report."
  },
  g20AiReport: {
    title: "G20 Summit: A Warning on AI Risks",
    file: "./assets/g20-ai-report.mp4",
    poster: "./assets/g20-ai-report.webp",
    portrait: true
  },
  googleYearInSearch: {
    title: "What Arabs Searched for in 2026",
    file: "./assets/google-year-in-search-2026.mp4",
    poster: "./assets/google-year-in-search-2026.webp",
    portrait: true
  },
  mattDamonWater: {
    title: "Matt Damon in Abu Dhabi: A Mission Beyond Cinema",
    file: "./assets/matt-damon-water.mp4",
    poster: "./assets/matt-damon-water.webp",
    portrait: true
  },
  goldReport: {
    title: "Gold: Sell or Buy?",
    embed: "https://www.youtube-nocookie.com/embed/D_rtHOw5gS8",
    watch: "https://www.youtube.com/shorts/D_rtHOw5gS8",
    portrait: true
  },
  uaeUnionDay: {
    title: "UAE Union Day: 55 Years of Glory",
    embed: "https://www.youtube-nocookie.com/embed/pJWXMDMsl3g",
    watch: "https://www.youtube.com/shorts/pJWXMDMsl3g",
    portrait: true
  },
  nvidiaReturn: {
    title: "Jensen Huang’s Return to NVIDIA",
    file: "./assets/nvidia-return.mp4",
    poster: "./assets/nvidia-return.webp"
  },
  futureApproaches: {
    title: "The Future Is Getting Closer",
    embed: "https://www.youtube-nocookie.com/embed/wn8DSwWYZ3I",
    watch: "https://youtube.com/shorts/wn8DSwWYZ3I?si=iNVlWvC84NRKymX8",
    portrait: true
  },
  anthropicReport: {
    title: "Anthropic and the AI Wealth Boom",
    embed: "https://www.youtube-nocookie.com/embed/wTsf_6j28bQ",
    watch: "https://youtube.com/shorts/wTsf_6j28bQ?si=C6Mr6C6mwyttMGAq",
    portrait: true
  },
  leadersSummit: {
    title: "Trump, Xi and Putin: A Summit for Peace",
    embed: "https://www.youtube-nocookie.com/embed/t_82MqY66Uk",
    watch: "https://youtube.com/shorts/t_82MqY66Uk?si=jWktoL5FeOHfnXTD",
    portrait: true
  },
  usOutages: {
    title: "U.S. Outages and Conspiracy Theories",
    embed: "https://www.youtube-nocookie.com/embed/mpKsE3xoglo",
    watch: "https://youtube.com/shorts/mpKsE3xoglo?si=mTMcleSG3g3aGNk8",
    portrait: true
  },
  gazaWinter: {
    title: "Gaza’s Winter of Cold and Fire",
    file: "./assets/gaza-winter.mp4",
    poster: "./assets/gaza-winter.webp",
    videoIntro: "Music: The Long Dark by Scott Buckley (scottbuckley.com.au), CC BY 4.0."
  },
  elNino: {
    title: "El Niño and the UAE Winter",
    file: "./assets/el-nino.mp4",
    poster: "./assets/el-nino.webp"
  },
  iran: {
    title: "Trump and the War with Iran",
    file: "./assets/iran-report.mp4",
    poster: "./assets/iran-report.webp"
  },
  dreams: {
    title: "Selling the Illusion",
    file: "./assets/dreams-for-sale.mp4",
    poster: "./assets/dreams-for-sale.webp"
  },
  fuelPrices: {
    title: "Why Petrol Prices Don’t Always Follow Oil",
    embed: "https://www.youtube-nocookie.com/embed/kg8aQ6eEwTM",
    watch: "https://www.youtube.com/watch?v=kg8aQ6eEwTM"
  }
};

const dialog = document.querySelector("#viewer");
const title = document.querySelector("#dialog-title");
const content = document.querySelector("#dialog-content");
const closeButton = document.querySelector(".close");
let opener;
const dialogTranslations = [];
const translate = text => window.PortfolioI18n?.t(text) ?? text;

function translatedCopy(node, source, suffix = "", attribute = null) {
  const binding = { node, source, suffix, attribute };
  dialogTranslations.push(binding);
  updateDialogCopy(binding);
}

function updateDialogCopy({ node, source, suffix, attribute }) {
  const value = translate(source) + suffix;
  if (attribute) node.setAttribute(attribute, value);
  else node.textContent = value;
}

window.addEventListener("portfolio:languagechange", () => {
  dialogTranslations.forEach(updateDialogCopy);
});

function externalLink(url, text, className) {
  const link = document.createElement("a");
  link.href = url;
  link.target = "_blank";
  link.rel = "noopener";
  translatedCopy(link, text, " ↗");
  if (className) link.className = className;
  return link;
}

function openProject(button) {
  const videoMode = Boolean(button.dataset.video);
  const project = projects[button.dataset.video || button.dataset.case];
  opener = button;
  dialogTranslations.length = 0;
  translatedCopy(title, project.title);
  dialog.classList.toggle("video-dialog", videoMode);
  dialog.classList.toggle("landscape-dialog", videoMode && Boolean(project.landscape));
  dialog.classList.toggle("portrait-dialog", videoMode && Boolean(project.portrait));
  content.replaceChildren();

  if (videoMode && project.videoIntro) {
    const intro = document.createElement("p");
    intro.className = "video-intro";
    translatedCopy(intro, project.videoIntro);
    content.append(intro);
  }

  if (videoMode && project.file) {
    const player = document.createElement("video");
    player.src = project.file;
    if (project.poster) player.poster = project.poster;
    player.controls = true;
    player.playsInline = true;
    player.preload = "metadata";
    content.append(player);
    if (project.watch) content.append(externalLink(project.watch, "Watch on YouTube", "player-link"));
    dialog.showModal();
    player.play().catch(() => {});
    return;
  }

  if (videoMode) {
    const player = document.createElement("iframe");
    player.src = project.embed;
    translatedCopy(player, project.title, "", "title");
    player.allow = "encrypted-media; picture-in-picture";
    player.allowFullscreen = true;
    content.append(player, externalLink(project.watch, "Watch on YouTube", "player-link"));
  } else {
    const copy = document.createElement("div");
    copy.className = "case-copy";
    for (const [label, text] of [["The problem", project.problem], ["My role", project.build]]) {
      const paragraph = document.createElement("p");
      const heading = document.createElement("strong");
      translatedCopy(heading, label);
      const body = document.createTextNode("");
      translatedCopy(body, text);
      paragraph.append(heading, document.createElement("br"), body);
      copy.append(paragraph);
    }
    if (project.link) {
      const links = document.createElement("div");
      links.className = "case-links";
      links.append(externalLink(project.link, project.linkText));
      if (project.repository) links.append(externalLink(project.repository, "View on GitHub"));
      if (project.mobileApp) links.append(externalLink(project.mobileApp, "Future Pressroom AI Mobile App"));
      copy.append(links);
    }
    content.append(copy);
  }
  dialog.showModal();
}

document.querySelectorAll("[data-video], [data-case]").forEach((button) => {
  button.addEventListener("click", () => openProject(button));
});

function openLinkedWorkPanel() {
  const panel = document.getElementById(location.hash.slice(1));
  if (panel?.matches("details.work-panel")) panel.open = true;
}

openLinkedWorkPanel();
window.addEventListener("hashchange", openLinkedWorkPanel);
closeButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) dialog.close();
});
dialog.addEventListener("close", () => {
  content.replaceChildren();
  dialogTranslations.length = 0;
  opener?.focus();
});

const pointerSupportsHover = matchMedia("(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)");
document.querySelectorAll("[data-cursor]").forEach((card) => {
  card.addEventListener("pointermove", (event) => {
    if (!pointerSupportsHover.matches || event.pointerType !== "mouse") return;
    const rect = card.getBoundingClientRect();
    const x = Math.min(rect.width - 37, Math.max(37, event.clientX - rect.left));
    const y = Math.min(rect.height - 37, Math.max(37, event.clientY - rect.top));
    card.style.setProperty("--x", x + "px");
    card.style.setProperty("--y", y + "px");
    card.classList.add("is-tracking");
  });
  card.addEventListener("pointerleave", () => card.classList.remove("is-tracking"));
});


