/* ------------------------------------------------------------
   Projects data.
   Each project has "shots" (screenshots shown as an auto-playing
   slideshow). To use a REAL screen recording instead, put the .mp4 in
   a "videos" folder and set  video: "videos/your-file.mp4"
   ------------------------------------------------------------ */
const projects = [
  {
    title: "Bus Ticket Management System",
    shots: ["images/projects/bus-1.jpg", "images/projects/bus-2.jpg", "images/projects/bus-3.jpg", "images/projects/bus-4.jpg", "images/projects/bus-5.jpg"],
    date: "May 2026",
    cat: "desktop",
    desc: "Desktop application in Python and Tkinter, backed by Oracle Database XE, that digitizes the full bus ticket lifecycle: passenger registration, seat booking, payment, cancellation, rescheduling and ticket transfer. Built on the MVC pattern, with Oracle triggers and stored procedures for data integrity and seat availability, and full CRUD for every entity.",
    tags: ["Python", "Tkinter", "Oracle XE", "MVC", "SQL"],
    preview: `<div class="win"><div class="row"><b>Route</b><span>ISB → LHR</span></div><div class="row"><b>Seat</b><span>12A</span></div><div class="seats">${Array.from({length:24},(_, i)=>`<i class="${[1,4,5,9,12,14,18,21].includes(i)?"on":""}"></i>`).join("")}</div><div class="btnmini">Book ticket</div></div>`,
    video: "", link: ""
  },
  {
    title: "Expression Converter and Evaluator",
    shots: ["images/projects/expr-1.jpg", "images/projects/expr-2.jpg", "images/projects/expr-3.jpg"],
    date: "Dec 2025",
    cat: "desktop",
    desc: "Processes mathematical expressions in infix, prefix and postfix notation. Shows a practical use of the stack data structure for expression conversion and evaluation, with a graphical interface built with SFML.",
    tags: ["Data Structures", "Stack", "SFML", "GUI"],
    preview: `<div class="win"><div class="row"><b>Infix</b><span>(A+B)*C</span></div><div class="row"><b>Postfix</b><span>AB+C*</span></div><div class="stack"><b>*</b><b>+</b><b>(</b></div></div>`,
    video: "", link: ""
  },
  {
    title: "Quiz App",
    shots: ["images/projects/quiz-1.jpg", "images/projects/quiz-2.jpg", "images/projects/quiz-3.jpg"],
    date: "Jul 2026",
    cat: "react",
    desc: "Interactive quiz built with React, JavaScript and CSS during my Web and App Development internship at Inquisitors Society. Multiple-choice questions with live score tracking, React state management, conditional rendering and a responsive gradient-themed interface.",
    tags: ["React.js", "JavaScript", "CSS"],
    preview: `<div class="win"><div class="row"><b>Question 3 of 10</b><span>Score: 2</span></div><div class="bar"><i style="width:30%"></i></div><div class="opt o1">Option A</div><div class="opt o2">Option B</div><div class="opt o3">Option C</div></div>`,
    video: "", link: "https://github.com/mout456/Inter-249/tree/main/Quiz-App"
  },
  {
    title: "Google Search Clone",
    date: "Aug 2026",
    cat: "web",
    desc: "Multi-page static recreation of Google Search with three connected pages: Search, Image Search and Advanced Search. Pixel-close layout and the multicolour wordmark in custom CSS, plus a working advanced search form (exact phrase, any of these words, excluded words) that submits real queries.",
    tags: ["HTML5", "CSS3", "JavaScript"],
    preview: `<div class="win"><div class="glogo"><b>G</b><b>o</b><b>o</b><b>g</b><b>l</b><b>e</b></div><div class="search"><span class="typing">web development</span></div></div>`,
    video: "", link: "https://github.com/me50/mout456/Project0"
  },
  {
    title: "Currency Converter Web App",
    shots: ["images/projects/currency-1.jpg", "images/projects/currency-2.jpg"],
    date: "2026",
    cat: "web",
    desc: "Responsive web app that converts between 150+ currencies using live exchange rates from a public API. Country flags update with the selected currency, and a clear result card shows the rate and converted amount. Built with vanilla JavaScript (Fetch API, async/await, DOM manipulation) and no frameworks.",
    tags: ["HTML5", "CSS3", "Fetch API", "async/await"],
    preview: `<div class="win"><div class="row"><b>From</b><span>🇵🇰 PKR  5000</span></div><div class="row"><b>To</b><span>🇺🇸 USD</span></div><div class="big">18.0732</div><div class="btnmini">Convert now</div></div>`,
    video: "", link: "https://github.com/mout456/CurrencyConverterProject"
  },
  {
    title: "React Post Fetcher",
    shots: ["images/projects/posts-1.jpg", "images/projects/posts-2.jpg"],
    date: "2026",
    cat: "react",
    desc: "React app that fetches posts dynamically with the Fetch API and shows loading and error states. Each post can be hidden or shown individually. Uses useState and useEffect for state management, AbortController for request cleanup, and a modern responsive layout with CSS Grid and Flexbox.",
    tags: ["React.js", "Hooks", "Fetch API", "CSS Grid"],
    preview: `<div class="win"><div class="postgrid">${'<div class="post"></div>'.repeat(6)}</div></div>`,
    video: "", link: "https://github.com/mout456/ReactPostFetcher"
  },
  {
    title: "To-Do List App",
    shots: ["images/projects/todo-1.jpg", "images/projects/todo-2.jpg"],
    date: "2026",
    cat: "web",
    desc: "Responsive to-do web app with a dark-green and brass design, built with HTML, CSS and vanilla JavaScript. Add, edit and delete tasks, live search with a no-matches state, a task counter, and tasks saved in localStorage so they persist after a refresh. Includes accessible focus styles and reduced-motion support.",
    tags: ["HTML5", "CSS3", "JavaScript", "localStorage"],
    preview: `<div class="win"><div class="todo">Finish lab assignment</div><div class="todo">Push portfolio to GitHub</div><div class="todo">Revise data structures</div><div class="todo">Apply for internship</div></div>`,
    video: "", link: "https://github.com/mout456/To-DoListApp"
  }
];

const skills = ["HTML5", "CSS3", "JavaScript", "React.js", "Python", "Tkinter", "Oracle SQL", "Data Structures", "DOM manipulation", "async / await", "Web Storage", "Fetch API", "Git and GitHub", "MS Excel", "Prompt engineering"];

/* ---------- Render projects ---------- */
const grid = document.getElementById("projectGrid");
const esc = s => s.replace(/[&<>"]/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

function previewHTML(p) {
  if (p.video) return `<div class="preview"><video src="${esc(p.video)}" muted loop playsinline preload="metadata"></video></div>`;
  if (p.shots) {
    const imgs = p.shots.map((src, k) => `<img src="${src}" alt="${esc(p.title)} screenshot ${k + 1}" loading="lazy" class="${k === 0 ? "active" : ""}">`).join("");
    return `<div class="preview slides">${imgs}</div>`;
  }
  return `<div class="preview">${p.preview}</div>`;
}

/* Auto-play every slideshow */
function advance(root) {
  const imgs = root.querySelectorAll("img");
  if (imgs.length < 2) return;
  let i = [...imgs].findIndex(x => x.classList.contains("active"));
  imgs[i].classList.remove("active");
  imgs[(i + 1) % imgs.length].classList.add("active");
}
setInterval(() => document.querySelectorAll("#projectGrid .slides, #mStage .slides").forEach(advance), 2600);

projects.forEach((p, i) => {
  const short = p.desc.length > 150 ? p.desc.slice(0, 150).replace(/\s+\S*$/, "") + "…" : p.desc;
  const card = document.createElement("article");
  card.className = "card";
  card.dataset.cat = p.cat;
  card.innerHTML = `
    ${previewHTML(p)}
    <div class="card-body">
      <span class="when">${esc(p.date)}</span>
      <h3>${esc(p.title)}</h3>
      <p>${esc(short)}</p>
      <div class="tags">${p.tags.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <div class="card-actions">
        <button class="btn primary" data-open="${i}">Watch demo</button>
        ${p.link ? `<a class="btn ghost" href="${esc(p.link)}" target="_blank" rel="noopener">Source code</a>` : ""}
      </div>
    </div>`;
  grid.appendChild(card);
});

/* ---------- Filters ---------- */
document.getElementById("filters").addEventListener("click", e => {
  const chip = e.target.closest(".chip");
  if (!chip) return;
  document.querySelectorAll(".chip").forEach(c => c.classList.toggle("active", c === chip));
  const f = chip.dataset.filter;
  grid.querySelectorAll(".card").forEach(c => c.classList.toggle("hide", f !== "all" && c.dataset.cat !== f));
});

/* ---------- Demo modal ---------- */
const modal = document.getElementById("modal");
const stage = document.getElementById("mStage");
let lastFocus = null;

function openModal(i) {
  const p = projects[i];
  lastFocus = document.activeElement;
  document.getElementById("mTitle").textContent = p.title;
  document.getElementById("mDesc").textContent = p.desc;
  document.getElementById("mTags").innerHTML = p.tags.map(t => `<span>${esc(t)}</span>`).join("");
  stage.innerHTML = p.video
    ? `<video src="${esc(p.video)}" controls autoplay muted loop playsinline style="width:100%"></video>`
    : previewHTML(p);
  if (p.shots && p.shots.length > 1) {
    stage.insertAdjacentHTML("beforeend", `<div class="slide-ctrl"><button type="button" data-dir="-1" aria-label="Previous screenshot">Prev</button><button type="button" data-dir="1" aria-label="Next screenshot">Next</button></div>`);
  }
  const link = document.getElementById("mLink");
  link.hidden = !p.link;
  if (p.link) link.href = p.link;
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  document.getElementById("modalClose").focus();
}
function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  stage.innerHTML = "";
  if (lastFocus) lastFocus.focus();
}
grid.addEventListener("click", e => {
  const b = e.target.closest("[data-open]");
  if (b) openModal(+b.dataset.open);
});
stage.addEventListener("click", e => {
  const b = e.target.closest("[data-dir]");
  if (!b) return;
  const imgs = [...stage.querySelectorAll(".slides img")];
  const i = imgs.findIndex(x => x.classList.contains("active"));
  imgs[i].classList.remove("active");
  imgs[(i + +b.dataset.dir + imgs.length) % imgs.length].classList.add("active");
});
document.getElementById("modalClose").addEventListener("click", closeModal);
modal.addEventListener("click", e => { if (e.target === modal) closeModal(); });
document.addEventListener("keydown", e => { if (e.key === "Escape" && modal.classList.contains("open")) closeModal(); });

/* Play real videos on hover in the cards */
grid.addEventListener("mouseover", e => { const v = e.target.closest(".card")?.querySelector("video"); if (v) v.play(); });
grid.addEventListener("mouseout", e => { const v = e.target.closest(".card")?.querySelector("video"); if (v) v.pause(); });

/* ---------- Skills ---------- */
document.getElementById("skillTags").innerHTML = skills.map(s => `<span>${s}</span>`).join("");

/* ---------- Mobile menu ---------- */
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click", () => {
  const open = navLinks.classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
navLinks.addEventListener("click", e => {
  if (e.target.tagName === "A") { navLinks.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false"); }
});

/* ---------- Highlight current section in nav ---------- */
const links = [...navLinks.querySelectorAll("a:not(.nav-cta)")];
const io = new IntersectionObserver(entries => {
  entries.forEach(en => {
    if (en.isIntersecting) links.forEach(a => a.classList.toggle("active", a.getAttribute("href") === "#" + en.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
links.forEach(a => { const s = document.querySelector(a.getAttribute("href")); if (s) io.observe(s); });

/* ---------- Contact form (opens the visitor's email app) ---------- */
document.getElementById("contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const name = document.getElementById("cName").value.trim();
  const email = document.getElementById("cEmail").value.trim();
  const msg = document.getElementById("cMsg").value.trim();
  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(msg + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = `mailto:syedamf2005@gmail.com?subject=${subject}&body=${body}`;
  document.getElementById("formNote").textContent = "Opening your email app. Press send there to finish.";
});

document.getElementById("year").textContent = new Date().getFullYear();
