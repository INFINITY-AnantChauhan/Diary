/* ---------- DATA ---------- */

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

/* ---------- HELPERS ---------- */

const getUsers = () => JSON.parse(localStorage.users);
const getChapters = () => JSON.parse(localStorage.chapters);
const currentUser = () => JSON.parse(localStorage.currentUser || "null");

/* ---------- LOGIN ---------- */

function login() {
  const email = emailInput.value;
  const password = passwordInput.value;

  const user = getUsers().find(
    u => u.email === email && u.password === password
  );

  if (!user) return alert("Invalid credentials");

  localStorage.currentUser = JSON.stringify(user);

  if (user.role === "admin") location.href = "admin.html";
  else location.href = "writer.html";
}

/* ---------- WRITER ---------- */

function submitChapter() {
  const chapters = getChapters();

  chapters.push({
    id: Date.now(),
    title: title.value,
    content: content.value,
    authorId: currentUser().id,
    status: "pending",
    date: new Date().toLocaleDateString()
  });

  localStorage.chapters = JSON.stringify(chapters);
  alert("Submitted for review ✨");
  loadWriterChapters();
}

function loadWriterChapters() {
  const box = document.getElementById("writerChapters");
  const user = currentUser();

  const list = getChapters().filter(c => c.authorId === user.id);

  box.innerHTML = list.length
    ? list.map(c => `<div class="card">${c.title} — ${c.status}</div>`).join("")
    : `<p class="muted">No chapters yet.</p>`;
}

/* ---------- ADMIN ---------- */

function loadPendingChapters() {
  const box = document.getElementById("pendingChapters");

  const list = getChapters().filter(c => c.status === "pending");

  box.innerHTML = list.length
    ? list.map(c => `
      <div class="card">
        <h4>${c.title}</h4>
        <p>${c.content}</p>
        <button onclick="updateStatus(${c.id},'approved')">Approve</button>
        <button onclick="updateStatus(${c.id},'rejected')">Reject</button>
      </div>
    `).join("")
    : `<p class="muted">No pending chapters.</p>`;
}

function updateStatus(id, status) {
  const chapters = getChapters();
  const chapter = chapters.find(c => c.id === id);
  chapter.status = status;
  localStorage.chapters = JSON.stringify(chapters);
  loadPendingChapters();
}

/* ---------- READER ---------- */

function loadApprovedChapters() {
  const box = document.getElementById("approvedChapters");

  const list = getChapters().filter(c => c.status === "approved");

  box.innerHTML = list.length
    ? list.map(c => `
      <div class="card">
        <h3>${c.title}</h3>
        <p>${c.content}</p>
      </div>
    `).join("")
    : `<p class="muted">Nothing published yet.</p>`;
}

/* ---------- MODES ---------- */

function toggleDark() {
  document.body.classList.toggle("dark");
}

function toggleFocus() {
  document.body.classList.toggle("focus");
}
