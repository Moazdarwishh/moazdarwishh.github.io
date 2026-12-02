const PROJECTS = [
  {
    title: "Multi-Agent System",
    status: "progress",
    description: "A team of AI agents built with LangGraph that collaborate, use tools and split complex tasks between specialized agents.",
    stack: ["LangGraph", "LangChain", "Python"],
    github: "",
    demo: "",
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

/* ---------- Rendering (no need to edit below this line) ---------- */
const STATUS_LABEL = { live: "Live", progress: "In progress", soon: "Coming soon" };
const chips = list => list.map(item => `<span class="chip">${item}</span>`).join("");

function renderProjects() {
  document.getElementById("project-grid").innerHTML = PROJECTS.map(p => `
    <div class="card project">
      <div class="project-top">
        <h3>${p.title}</h3>
        <span class="status ${p.status}">${STATUS_LABEL[p.status]}</span>
      </div>
      <p>${p.description}</p>
      <div class="chips">${chips(p.stack)}</div>
      ${p.embed ? `<iframe class="demo-frame" src="${p.embed}" loading="lazy" title="${p.title} demo"></iframe>` : ""}
      <div class="links">
        ${p.demo
          ? `<a class="btn btn-primary" href="${p.demo}" target="_blank" rel="noopener">Live demo</a>`
          : `<span class="btn btn-ghost disabled">Demo coming soon</span>`}
        ${p.github ? `<a class="btn btn-ghost" href="${p.github}" target="_blank" rel="noopener">View code</a>` : ""}
      </div>
    </div>`).join("");
}

function renderCertificates() {
  document.getElementById("cert-grid").innerHTML = CERTIFICATES.map(c => `
    <div class="card cert">
      <h3>${c.title}</h3>
      <div class="org">${c.org}</div>
      <div class="date">${c.date}</div>
      <div class="chips">${chips(c.topics)}</div>
      ${c.link ? `<div class="links"><a class="btn btn-ghost" href="${c.link}" target="_blank" rel="noopener">View certificate</a></div>` : ""}
    </div>`).join("");
}

renderProjects();
renderCertificates();
document.getElementById("year").textContent = new Date().getFullYear();
