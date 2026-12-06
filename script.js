const PROJECTS = [
  {
    title: "Music Store Support Assistant",
    status: "live",
    description: "A multi-agent customer support assistant built with LangGraph. A supervisor routes each question to a music catalog or billing agent, customers verify their identity before seeing their own purchases, and each step streams live into a Next.js chat. The demo runs on a free server, so the first load may take up to a minute.",
    stack: ["LangGraph", "Multi-Agent", "FastAPI", "Next.js", "Docker"],
    github: "https://github.com/Moazdarwishh/MultiAgent_MusicStore_App",
    demo: "https://multi-agent-music-store-app.vercel.app",
    embed: ""
  },
  {
    title: "Chat With Your Documents",
    status: "soon",
    description: "Upload PDFs and ask questions in plain language. Answers come from your documents, with sources cited.",
    stack: ["RAG", "LangChain", "FAISS", "Streamlit"],
    github: "",
    demo: "",
    embed: ""
  },
  {
    title: "Business Support Chatbot",
    status: "soon",
    description: "A support bot trained on a company's website and FAQs that answers in Arabic and English around the clock.",
    stack: ["RAG", "LangChain", "Hugging Face"],
    github: "",
    demo: "",
    embed: ""
  },
  {
    title: "Advanced RAG Assistant",
    status: "soon",
    description: "A research assistant using query rewriting, re-ranking and self-checking for more accurate answers.",
    stack: ["Advanced RAG", "LangGraph", "FAISS"],
    github: "",
    demo: "",
    embed: ""
  }
];

/* =====================================================================
   CERTIFICATES
   ---------------------------------------------------------------------
   Paste the link to each certificate in "link". It can be a GitHub file,
   a Google Drive link, or a LinkedIn credential URL.
   While "link" is empty, the "View certificate" button stays hidden.
   ===================================================================== */
const CERTIFICATES = [
  {
    title: "Generative AI Diploma",
    org: "Edges Academy",
    date: "Jan 2026 – May 2026",
    topics: ["Transformers & LLMs", "LangChain & LCEL", "Naive & Advanced RAG", "LangGraph", "Multi-Agent Systems"],
    link: ""
  },
  {
    title: "Artificial Intelligence Course",
    org: "NTI, powered by Huawei",
    date: "Jan 2025 – Feb 2025",
    topics: ["Python", "Machine Learning", "Deep Learning", "NumPy & Pandas", "AI Ethics"],
    link: ""
  }
];

/* Words that rotate in the hero sentence "I build ___ that actually know your business" */
const ROTATING_WORDS = ["AI chatbots", "RAG systems", "AI agents", "support bots"];


/* ---------- Everything below runs the site (no need to edit) ---------- */
const STATUS_LABEL = { live: "Live", progress: "In progress", soon: "Coming soon" };
const chips = list => list.map(item => `<span class="chip">${item}</span>`).join("");

/* Project cards */
function renderProjects() {
  document.getElementById("project-grid").innerHTML = PROJECTS.map(p => `
    <div class="card project reveal" data-status="${p.status}">
      <div class="project-top">
        <h3>${p.title}</h3>
        <span class="status ${p.status}">${STATUS_LABEL[p.status]}</span>
      </div>
      <p>${p.description}</p>
      <div class="chips">${chips(p.stack)}</div>
      ${p.embed ? `<iframe class="demo-frame" src="${p.embed}" loading="lazy" title="${p.title} demo"></iframe>` : ""}
      <div class="links">
        ${p.demo
          ? `<a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener">Live demo <span class="arrow">→</span></a>`
          : `<span class="btn btn-ghost disabled">Demo coming soon</span>`}
        ${p.github ? `<a class="btn btn-ghost" href="${p.github}" target="_blank" rel="noopener">View code</a>` : ""}
      </div>
    </div>`).join("");
}

/* Filter buttons: only shows a filter if at least one project has that status */
function renderFilters() {
  const used = ["live", "progress", "soon"].filter(s => PROJECTS.some(p => p.status === s));
  const filters = [{ key: "all", label: "All" }, ...used.map(s => ({ key: s, label: STATUS_LABEL[s] }))];
  const box = document.getElementById("filters");
  box.innerHTML = filters.map((f, i) =>
    `<button class="filter${i === 0 ? " active" : ""}" data-filter="${f.key}">${f.label}</button>`).join("");

  box.addEventListener("click", e => {
    const btn = e.target.closest(".filter");
    if (!btn) return;
    box.querySelectorAll(".filter").forEach(b => b.classList.toggle("active", b === btn));
    const key = btn.dataset.filter;
    document.querySelectorAll(".project").forEach(card => {
      card.classList.toggle("hidden", key !== "all" && card.dataset.status !== key);
    });
  });
}

/* Certificate cards */
function renderCertificates() {
  document.getElementById("cert-grid").innerHTML = CERTIFICATES.map(c => `
    <div class="card cert reveal">
      <h3>${c.title}</h3>
      <div class="org">${c.org}</div>
      <div class="date">${c.date}</div>
      <div class="chips">${chips(c.topics)}</div>
      ${c.link ? `<div class="links"><a class="btn btn-ghost" href="${c.link}" target="_blank" rel="noopener">View certificate <span class="arrow">→</span></a></div>` : ""}
    </div>`).join("");
}

/* Fade-in sections as you scroll */
function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    items.forEach(el => el.classList.add("visible"));
    return;
  }
  const io = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el, i) => {
    el.style.transitionDelay = `${(i % 3) * 80}ms`;   // small stagger inside each row
    io.observe(el);
  });
}

/* Rotating word in the hero */
function setupRotator() {
  const el = document.getElementById("rotator");
  let i = 0;
  setInterval(() => {
    el.classList.add("out");
    setTimeout(() => {
      i = (i + 1) % ROTATING_WORDS.length;
      el.textContent = ROTATING_WORDS[i];
      el.classList.remove("out");
    }, 300);
  }, 2600);
}

/* Nav shadow, active link, progress bar, back-to-top button */
function setupScroll() {
  const nav = document.getElementById("nav");
  const bar = document.getElementById("progress");
  const toTop = document.getElementById("to-top");
  const links = [...document.querySelectorAll(".nav-links a")];
  const sections = links.map(a => document.querySelector(a.getAttribute("href")));

  function onScroll() {
    const y = window.scrollY;
    const max = document.documentElement.scrollHeight - window.innerHeight;
    bar.style.width = `${max > 0 ? (y / max) * 100 : 0}%`;
    nav.classList.toggle("scrolled", y > 10);
    toTop.classList.toggle("show", y > 600);

    let current = -1;
    sections.forEach((s, i) => { if (s && s.offsetTop - 120 <= y) current = i; });
    links.forEach((a, i) => a.classList.toggle("active", i === current));
  }
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
}

/* Mobile menu */
function setupMenu() {
  const btn = document.getElementById("menu-btn");
  const menu = document.getElementById("nav-links");
  btn.addEventListener("click", () => {
    const open = menu.classList.toggle("open");
    btn.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", open);
  });
  menu.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
    menu.classList.remove("open");
    btn.classList.remove("open");
    btn.setAttribute("aria-expanded", false);
  }));
}

/* Click the email button: copies the address and shows a message.
   If copying isn't allowed, it opens the email app instead. */
function setupCopyEmail() {
  const btn = document.getElementById("copy-email");
  const toast = document.getElementById("toast");
  btn.addEventListener("click", async () => {
    const email = btn.dataset.email;
    try {
      await navigator.clipboard.writeText(email);
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 2000);
    } catch {
      window.location.href = `mailto:${email}`;
    }
  });
}

renderProjects();
renderFilters();
renderCertificates();
setupReveal();
setupRotator();
setupScroll();
setupMenu();
setupCopyEmail();
document.getElementById("year").textContent = new Date().getFullYear();