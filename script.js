const root = document.documentElement;
const langToggle = document.querySelector("#langToggle");
const themeToggle = document.querySelector("#themeToggle");
const cursorGlow = document.querySelector(".cursor-glow");
const canvas = document.querySelector("#starfield");
const ctx = canvas.getContext("2d");

const copy = {
  zh: {
    brand: "許家瑜",
    navAbout: "關於",
    navTimeline: "事蹟",
    navWork: "專案",
    navContact: "聯絡",
    heroEyebrow: "互動設計師 / 前端創作者 / 城市觀察者",
    heroName: "許家瑜",
    heroTitle: "把資料變成會呼吸的介面。",
    heroLede: "我專注於打造具敘事感的網頁體驗，擅長把品牌、動畫與資料視覺化整合成一張令人記得住的電子名片。",
    heroCta: "開始合作",
    heroAlt: "查看作品",
    metricProjects: "互動專案",
    metricAwards: "設計獎項",
    aboutEyebrow: "關於我",
    aboutTitle: "在秩序與驚喜之間，設計可被感受到的資訊。",
    aboutCard1Title: "目前身分",
    aboutCard1Text: "自由接案前端設計師，曾任新創產品設計顧問，擅長建立視覺系統與互動原型。",
    aboutCard2Title: "興趣",
    aboutCard2Text: "夜間攝影、合成器音色、咖啡地圖、展覽筆記，以及把 Excel 做得像太空船儀表板。",
    aboutCard3Title: "個人特色",
    aboutCard3Text: "能在抽象需求中快速找出敘事主軸，並用動畫節奏讓內容自然被看見。",
    timelineEyebrow: "事蹟",
    timelineTitle: "一些虛構但很像真的里程碑。",
    t1Title: "入選 Asia Digital Craft 30 Under 30",
    t1Text: "以「Live Resume」互動履歷作品獲選年度新銳創作者。",
    t2Title: "打造城市資料展演裝置",
    t2Text: "把捷運人流、雨量與音訊資料轉成可觸控的沉浸式牆面。",
    t3Title: "協助品牌網站轉換率提升 38%",
    t3Text: "重構首屏敘事、動畫節奏與行動裝置購買流程。",
    workEyebrow: "精選專案",
    workTitle: "像產品發表會一樣，把作品一幕一幕推近。",
    p1Title: "Nebula Note",
    p1Text: "AI 靈感筆記工具，包含情緒標籤與動態知識星圖。",
    p2Title: "Pulse Retail",
    p2Text: "零售營運儀表板，讓店長用 30 秒看懂一整天。",
    p3Title: "Monsoon Archive",
    p3Text: "把雨聲、照片與地圖做成一座可以瀏覽的記憶資料庫。",
    contactEyebrow: "聯絡我",
    contactTitle: "如果你的想法需要一點速度、光和秩序，我們可以聊聊。"
  },
  en: {
    brand: "Chia-Yu Hsu",
    navAbout: "About",
    navTimeline: "Milestones",
    navWork: "Work",
    navContact: "Contact",
    heroEyebrow: "Interaction Designer / Front-End Maker / Urban Observer",
    heroName: "Chia-Yu Hsu",
    heroTitle: "Interfaces that make data feel alive.",
    heroLede: "I design narrative web experiences that combine brand systems, motion, and data visualization into memorable personal and product stories.",
    heroCta: "Start a Project",
    heroAlt: "View Work",
    metricProjects: "Interactive Projects",
    metricAwards: "Design Awards",
    aboutEyebrow: "About",
    aboutTitle: "Designing information you can feel, between order and surprise.",
    aboutCard1Title: "Current Role",
    aboutCard1Text: "Independent front-end designer and former product design consultant for startups, focused on visual systems and interaction prototypes.",
    aboutCard2Title: "Interests",
    aboutCard2Text: "Night photography, synth textures, coffee maps, exhibition notes, and making spreadsheets look like spacecraft dashboards.",
    aboutCard3Title: "Signature",
    aboutCard3Text: "I find a clear narrative inside vague requirements, then use motion rhythm to make content naturally visible.",
    timelineEyebrow: "Milestones",
    timelineTitle: "Fictional achievements with a suspiciously believable glow.",
    t1Title: "Selected for Asia Digital Craft 30 Under 30",
    t1Text: "Recognized as an emerging creator for the interactive resume project Live Resume.",
    t2Title: "Built an Urban Data Installation",
    t2Text: "Turned metro flow, rainfall, and audio data into an immersive touch wall.",
    t3Title: "Improved Brand Site Conversion by 38%",
    t3Text: "Rebuilt the first-screen story, motion timing, and mobile purchase flow.",
    workEyebrow: "Selected Work",
    workTitle: "A portfolio that moves closer, scene by scene.",
    p1Title: "Nebula Note",
    p1Text: "An AI idea notebook with emotional tags and an animated knowledge galaxy.",
    p2Title: "Pulse Retail",
    p2Text: "A retail operations dashboard that lets managers read the day in 30 seconds.",
    p3Title: "Monsoon Archive",
    p3Text: "A browsable memory archive built from rain sounds, photos, and maps.",
    contactEyebrow: "Contact",
    contactTitle: "If your idea needs speed, light, and a little order, let's talk."
  }
};

let currentLang = localStorage.getItem("cy-lang") || "zh";
let currentTheme = localStorage.getItem("cy-theme") || "dark";
let stars = [];

function applyLanguage(lang) {
  currentLang = lang;
  document.documentElement.lang = lang === "zh" ? "zh-Hant" : "en";
  document.querySelectorAll("[data-i18n]").forEach((node) => {
    const key = node.dataset.i18n;
    node.textContent = copy[lang][key] || node.textContent;
  });
  langToggle.textContent = lang === "zh" ? "EN" : "中";
  localStorage.setItem("cy-lang", lang);

  if (window.gsap) {
    gsap.from("[data-i18n]", {
      y: 8,
      opacity: 0,
      duration: 0.35,
      stagger: 0.01,
      overwrite: true,
      ease: "power2.out"
    });
  }
}

function applyTheme(theme) {
  currentTheme = theme;
  root.dataset.theme = theme;
  localStorage.setItem("cy-theme", theme);
}

function resizeCanvas() {
  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  canvas.width = Math.floor(window.innerWidth * ratio);
  canvas.height = Math.floor(window.innerHeight * ratio);
  canvas.style.width = `${window.innerWidth}px`;
  canvas.style.height = `${window.innerHeight}px`;
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  stars = Array.from({ length: Math.min(120, Math.floor(window.innerWidth / 9)) }, () => ({
    x: Math.random() * window.innerWidth,
    y: Math.random() * window.innerHeight,
    r: Math.random() * 1.9 + 0.2,
    speed: Math.random() * 0.45 + 0.12,
    hue: Math.random() > 0.5 ? 190 : 258
  }));
}

function drawStars() {
  ctx.clearRect(0, 0, window.innerWidth, window.innerHeight);
  stars.forEach((star) => {
    star.y += star.speed;
    star.x += Math.sin(star.y * 0.01) * 0.2;
    if (star.y > window.innerHeight + 10) {
      star.y = -10;
      star.x = Math.random() * window.innerWidth;
    }
    ctx.beginPath();
    ctx.fillStyle = `hsla(${star.hue}, 100%, 72%, ${root.dataset.theme === "dark" ? 0.72 : 0.28})`;
    ctx.arc(star.x, star.y, star.r, 0, Math.PI * 2);
    ctx.fill();
  });
  requestAnimationFrame(drawStars);
}

function initGsap() {
  if (!window.gsap) {
    document.querySelectorAll(".reveal").forEach((item) => {
      item.style.opacity = 1;
      item.style.transform = "translateY(0)";
    });
    return;
  }
  gsap.registerPlugin(ScrollTrigger);

  gsap.from(".site-header", {
    y: -40,
    opacity: 0,
    duration: 0.8,
    ease: "power3.out"
  });

  gsap.from(".hero-copy > *", {
    y: 42,
    opacity: 0,
    duration: 1,
    stagger: 0.1,
    ease: "power3.out"
  });

  gsap.from(".orbital-card, .floating-metric", {
    scale: 0.82,
    rotate: -8,
    opacity: 0,
    duration: 1.2,
    stagger: 0.12,
    ease: "elastic.out(1, 0.7)"
  });

  gsap.to(".orbital-card", {
    y: -24,
    rotateZ: 2,
    duration: 3.2,
    repeat: -1,
    yoyo: true,
    ease: "sine.inOut"
  });

  gsap.utils.toArray(".reveal").forEach((item) => {
    gsap.to(item, {
      y: 0,
      opacity: 1,
      duration: 0.9,
      ease: "power3.out",
      scrollTrigger: {
        trigger: item,
        start: "top 82%",
        toggleActions: "play none none reverse"
      }
    });
  });

  gsap.utils.toArray(".project-card").forEach((card) => {
    gsap.to(card, {
      y: -22,
      scrollTrigger: {
        trigger: card,
        start: "top bottom",
        end: "bottom top",
        scrub: 1
      }
    });
  });

  document.querySelectorAll("[data-count]").forEach((counter) => {
    const target = Number(counter.dataset.count);
    gsap.to(counter, {
      textContent: target,
      duration: 1.8,
      snap: { textContent: 1 },
      ease: "power2.out",
      scrollTrigger: {
        trigger: counter,
        start: "top 85%"
      }
    });
  });
}

function bindMagneticButtons() {
  document.querySelectorAll(".magnetic").forEach((button) => {
    button.addEventListener("mousemove", (event) => {
      const rect = button.getBoundingClientRect();
      const x = event.clientX - rect.left - rect.width / 2;
      const y = event.clientY - rect.top - rect.height / 2;
      button.style.transform = `translate(${x * 0.12}px, ${y * 0.18}px)`;
    });
    button.addEventListener("mouseleave", () => {
      button.style.transform = "translate(0, 0)";
    });
  });
}

window.addEventListener("pointermove", (event) => {
  cursorGlow.style.setProperty("--x", `${event.clientX}px`);
  cursorGlow.style.setProperty("--y", `${event.clientY}px`);
});

themeToggle.addEventListener("click", () => {
  applyTheme(currentTheme === "dark" ? "light" : "dark");
});

langToggle.addEventListener("click", () => {
  applyLanguage(currentLang === "zh" ? "en" : "zh");
});

window.addEventListener("resize", resizeCanvas);

applyTheme(currentTheme);
applyLanguage(currentLang);
resizeCanvas();
drawStars();
bindMagneticButtons();
initGsap();
