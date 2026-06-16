const skillData = [
  {
    title: "Languages",
    items: ["Python", "SQL", "C"]
  },
  {
    title: "Frameworks",
    items: ["FastAPI", "Docker", "Git", "Postman"]
  },
  {
    title: "AI & ML",
    items: ["LangChain", "RAG", "OpenCV", "Dlib", "Scikit-Learn", "NLP"]
  },
  {
    title: "Databases",
    items: ["MySQL", "Supabase", "Firebase"]
  }
];

const projectData = [
  {
    title: "ClassPulse - AI-Powered Smart Attendance Platform",
    description: "Face recognition attendance, voice authentication, QR enrollment, attendance analytics, and attendance history.",
    badges: ["Computer Vision", "Voice Auth", "Analytics"],
    link: "https://github.com/abdras27/classpulse-ai-attendance-system"
  },
  {
    title: "AI Mock Interview Platform",
    description: "Technical interviews, coding assessments, aptitude tests, speech analysis, performance evaluation, and interview reports.",
    badges: ["Assessment", "Speech Analysis", "Reports"],
    link: "https://github.com/abdras27/ai-mock-interview-platform"
  },
  {
    title: "ATS Resume Analyzer",
    description: "Resume parsing, ATS scoring, semantic similarity matching, job description analysis, and PDF report generation.",
    badges: ["NLP", "ATS Scoring", "PDF Export"],
    link: "https://github.com/abdras27/ai-powered-ats-resume-analyzer"
  },
  {
    title: "RAG Admission Chatbot",
    description: "Retrieval-Augmented Generation chatbot using FastAPI, LangChain, Qdrant, and vector search.",
    badges: ["RAG", "FastAPI", "Vector Search"],
    link: "https://github.com/abdras27/rag-admission-chatbot"
  }
];

const root = document.documentElement;
const themeToggle = document.querySelector(".theme-toggle");
const navToggle = document.querySelector(".nav-toggle");
const navPanel = document.querySelector(".nav-panel");
const skillsGrid = document.getElementById("skillsGrid");
const projectsGrid = document.getElementById("projectsGrid");
const skillTemplate = document.getElementById("skillTemplate");
const projectTemplate = document.getElementById("projectTemplate");

function getPreferredTheme() {
  const saved = localStorage.getItem("portfolio-theme");
  if (saved) return saved;
  return "dark";
}

function setTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeToggle.setAttribute("aria-pressed", String(theme === "light"));
  themeToggle.querySelector(".theme-icon").textContent = isDark ? "\u263E" : "\u2600";
  themeToggle.querySelector(".theme-label").textContent = isDark ? "Dark" : "Light";
  localStorage.setItem("portfolio-theme", theme);
}

function toggleTheme() {
  const current = root.getAttribute("data-theme") || "dark";
  setTheme(current === "dark" ? "light" : "dark");
}

function createSkillCard(section) {
  const card = skillTemplate.content.firstElementChild.cloneNode(true);
  card.querySelector("h3").textContent = section.title;
  const tags = card.querySelector(".skill-tags");
  section.items.forEach((item) => {
    const span = document.createElement("span");
    span.textContent = item;
    tags.appendChild(span);
  });
  return card;
}

function createProjectCard(project, index) {
  const card = projectTemplate.content.firstElementChild.cloneNode(true);
  card.querySelector(".project-index").textContent = `0${index + 1}`;
  card.querySelector("h3").textContent = project.title;
  card.querySelector("p").textContent = project.description;
  const badges = document.createElement("div");
  badges.className = "project-badges";
  project.badges.forEach((badge) => {
    const span = document.createElement("span");
    span.textContent = badge;
    badges.appendChild(span);
  });
  const link = card.querySelector(".project-link");
  link.href = project.link;
  link.textContent = "GitHub";
  link.before(badges);
  return card;
}

function populateContent() {
  skillData.forEach((section) => skillsGrid.appendChild(createSkillCard(section)));
  projectData.forEach((project, index) => projectsGrid.appendChild(createProjectCard(project, index)));
}

function setupRevealAnimations() {
  const reveals = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  reveals.forEach((el, index) => {
    el.style.transitionDelay = `${Math.min(index * 90, 360)}ms`;
    observer.observe(el);
  });
}

function setupNav() {
  navToggle.addEventListener("click", () => {
    const isOpen = navPanel.classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });

  navPanel.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", () => {
      navPanel.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupActiveNav() {
  const sectionIds = ["home", "about", "skills", "projects", "education", "contact"];
  const navLinks = [...document.querySelectorAll('.nav-panel a[href^="#"]')];
  const sections = sectionIds.map((id) => document.getElementById(id)).filter(Boolean);

  const setActiveLink = (id) => {
    navLinks.forEach((link) => {
      const active = link.getAttribute("href") === `#${id}`;
      link.classList.toggle("active", active);
      if (active) {
        link.setAttribute("aria-current", "page");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  };

  const observer = new IntersectionObserver(
    (entries) => {
      const visible = entries
        .filter((entry) => entry.isIntersecting)
        .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
      if (visible) {
        setActiveLink(visible.target.id);
      }
    },
    { rootMargin: "-35% 0px -55% 0px", threshold: [0.15, 0.3, 0.5, 0.7] }
  );

  sections.forEach((section) => observer.observe(section));
  setActiveLink("home");
}

function setupThemeToggle() {
  themeToggle.addEventListener("click", toggleTheme);
}

setTheme(getPreferredTheme());
populateContent();
setupRevealAnimations();
setupNav();
setupActiveNav();
setupThemeToggle();
