// Selector de idioma ES/EN.
// El español está escrito directamente en el HTML (se ve igual sin JavaScript);
// aquí solo se guardan las traducciones al inglés.

const EN = {
  "skip": "Skip to content",
  "nav.about": "About",
  "nav.path": "Experience",
  "nav.projects": "Projects",
  "nav.tech": "Technologies",
  "nav.contact": "Contact",
  "hero.eyebrow": "Software developer · NTT DATA",
  "hero.lead": "I build backend software with Python and Java for insurance-sector projects: microservices, batch processing and cloud.",
  "hero.cta": "Get in touch",
  "hero.alt": "Portrait of Sergio León Mateos",
  "about.title": "About me",
  "about.p1": "I am a software developer at <strong>NTT DATA</strong>, working on an insurance-sector project. I work with Python and Java (Spring Boot) on a microservices architecture on AWS, with batch processes orchestrated with Airflow and Jenkins, and containers with Docker and Rancher.",
  "about.p2": "Before moving into software development I worked for eight years in logistics (2016–2024). In 2024 I decided to change direction and studied Multiplatform Application Development. During my internship at NTT DATA Salamanca, my team of four won the Final Challenge with a web application.",
  "about.p3": "I care about maintainable software: types, tests before code and documented decisions. Outside work I explore <strong>Spec-Driven Development</strong> with Claude.",
  "path.title": "Experience",
  "path.now": "Since June 2026",
  "path.fct.when": "March – June 2026",
  "path.fct.title": "Work placement · NTT DATA",
  "path.fct.text": "Placement for the vocational degree on the same insurance-sector project where I still work today.",
  "path.job.title": "Software developer · NTT DATA",
  "path.job.text": "Insurance-sector project: Python, Java and Spring Boot, microservices on AWS (S3, CloudWatch), Airflow, batch processes with Jenkins and Docker with Rancher. I use Kiro as a development assistant on the project.",
  "path.intern.when": "May 2025",
  "path.intern.title": "Internship · NTT DATA Salamanca",
  "path.intern.text": "100-hour internship. First place in the NTT DATA Final Challenge, in a team of four, with a CRUD web application.",
  "path.edu.title": "Higher Technician in Multiplatform Application Development",
  "path.edu.text": "Higher vocational degree.",
  "path.extra": "Additional training: Spring Boot fundamentals course (11 hours).",
  "projects.title": "Projects",
  "projects.p1": "Statistical analysis of La Primitiva's draw history and a bet generator with declared criteria. Probability and statistics, no prediction. Built with Spec-Driven Development and Claude Code.",
  "projects.p2": "CRUD web application with user and task management, built as a team during the NTT DATA internship. Winner of the Final Challenge.",
  "projects.p3": "Web application to manage a product catalogue, built with Spring Boot and Thymeleaf.",
  "projects.team": "Teamwork",
  "projects.view": "View on GitHub",
  "tech.title": "Technologies",
  "tech.lang": "Languages and frameworks",
  "tech.cloud": "Cloud and data",
  "tech.micro": "Microservices",
  "tech.ops": "Deployment and automation",
  "tech.quality": "Quality and AI assistants",
  "contact.title": "Contact",
  "contact.text": "If you want to talk about a project or an opportunity, write to me.",
  "contact.mail": "Email"
};

const META = {
  es: {
    title: "Sergio León Mateos · Desarrollador de software",
    description: "Sergio León Mateos, desarrollador de software en NTT DATA. Python, Java, Spring Boot, microservicios y AWS."
  },
  en: {
    title: "Sergio León Mateos · Software developer",
    description: "Sergio León Mateos, software developer at NTT DATA. Python, Java, Spring Boot, microservices and AWS."
  }
};

const textNodes = document.querySelectorAll("[data-i18n]");
const htmlNodes = document.querySelectorAll("[data-i18n-html]");
const altNodes = document.querySelectorAll("[data-i18n-alt]");
const buttons = document.querySelectorAll(".lang button");
const description = document.querySelector('meta[name="description"]');

// Guarda el texto original en español para poder volver a él.
const ES = new Map();
textNodes.forEach(el => ES.set(el, el.textContent));
htmlNodes.forEach(el => ES.set(el, el.innerHTML));
altNodes.forEach(el => ES.set(el, el.getAttribute("alt")));

function aplicar(lang) {
  const en = lang === "en";
  document.documentElement.lang = lang;

  textNodes.forEach(el => {
    el.textContent = en ? EN[el.dataset.i18n] ?? ES.get(el) : ES.get(el);
  });
  htmlNodes.forEach(el => {
    el.innerHTML = en ? EN[el.dataset.i18nHtml] ?? ES.get(el) : ES.get(el);
  });
  altNodes.forEach(el => {
    el.setAttribute("alt", en ? EN[el.dataset.i18nAlt] ?? ES.get(el) : ES.get(el));
  });

  document.title = META[lang].title;
  if (description) description.setAttribute("content", META[lang].description);
  buttons.forEach(b => b.setAttribute("aria-pressed", String(b.dataset.lang === lang)));
}

function idiomaInicial() {
  try {
    const guardado = localStorage.getItem("lang");
    if (guardado === "es" || guardado === "en") return guardado;
  } catch (_) { /* almacenamiento no disponible */ }
  return (navigator.language || "es").toLowerCase().startsWith("en") ? "en" : "es";
}

buttons.forEach(b => b.addEventListener("click", () => {
  const lang = b.dataset.lang;
  try { localStorage.setItem("lang", lang); } catch (_) { /* ignorar */ }
  aplicar(lang);
}));

const year = document.getElementById("year");
if (year) year.textContent = String(new Date().getFullYear());

const inicial = idiomaInicial();
if (inicial !== "es") aplicar(inicial);
