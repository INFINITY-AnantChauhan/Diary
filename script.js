/* ---------- INITIAL DATA ---------- */

if (!localStorage.users) {
  localStorage.users = JSON.stringify([
    {
      id: 1,
      name: "Anant",
      email: "anantchauhan2006@gmail.com",
      password: "Anant9@2006",
      role: "admin"
    }
  ]);
}

if (!localStorage.chapters) localStorage.chapters = "[]";
if (!localStorage.sections) localStorage.sections = "[]";

/* ---------- HELPERS ---------- */

const users = () => JSON.parse(localStorage.users);
const chapters = () => JSON.parse(localStorage.chapters);
const sections = () => JSON.parse(localStorage.sections);
const currentUser = () => JSON.parse(localStorage.currentUser || "null");

/* ---------- LOGIN ---------- */

function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const user = users().find(u => u.email === email && u.password === password);
  if (!user) return alert("Invalid login");

  localStorage.currentUser = JSON.stringify(user);
  location.href = "dashboard.html";
}

/* ---------- DASHBOARD ---------- */

function loadDashboard() {
  const user = currentUser();
  if (!user) return location.href = "login.html";

  dashTitle.innerText = `Welcome, ${user.name}`;

  if (user.role === "admin") {
    adminBox.classList.remove("hidden");
    loadPending();
  } else {
    writerBox.classList.remove("hidden");
    loadWriterChapters();
  }
}

/* ---------- WRITER ---------- */

function submitChapter() {
  const data = chapters();

  data.push({
    id: Date.now(),
    title: chapterTitle.value,
    content: chapterContent.value,
    authorId: currentUser().id,
    status: "pending",
    date: new Date().toLocaleDateString()
  });

  localStorage.chapters = JSON.stringify(data);
  alert("Submitted for approval");
  loadWriterChapters();
}

function loadWriterChapters() {
  const list = chapters().filter(c => c.authorId === currentUser().id);
  writerChapters.innerHTML = list.map(c =>
    `<p>${c.title} — <b>${c.status}</b></p>`
  ).join("");
}

/* ---------- ADMIN ---------- */

function loadPending() {
  const list = chapters().filter(c => c.status === "pending");

  pendingChapters.innerHTML = list.map(c => `
    <div class="card">
      <h4>${c.title}</h4>
      <p>${c.content}</p>
      <button onclick="updateStatus(${c.id},'approved')">Approve</button>
      <button onclick="updateStatus(${c.id},'rejected')">Reject</button>
    </div>
  `).join("");
}

function updateStatus(id, status) {
  const data = chapters();
  data.find(c => c.id === id).status = status;
  localStorage.chapters = JSON.stringify(data);
  loadPending();
}

/* ---------- SECTION ---------- */

function loadSection() {
  const params = new URLSearchParams(location.search);
  const sectionId = params.get("id");

  const list = chapters().filter(
    c => c.sectionId == sectionId && c.status === "approved"
  );

  chaptersList.innerHTML = list.map(c =>
    `<a href="chapter.html?id=${c.id}">${c.title}</a>`
  ).join("<br>");
}

/* ---------- CHAPTER ---------- */

function loadChapter() {
  const id = new URLSearchParams(location.search).get("id");
  const c = chapters().find(c => c.id == id);

  chapterTitle.innerText = c.title;
  chapterMeta.innerText = `Published on ${c.date}`;
  chapterContent.innerText = c.content;
}

/* ---------- MODES ---------- */

function toggleDark() {
  document.body.classList.toggle("dark");
}
function toggleFocus() {
  document.body.classList.toggle("focus");
}
