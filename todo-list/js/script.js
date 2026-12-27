const storageKey = "mah-l2bi-g21-revisions";
const form = document.getElementById("task-form");
const input = document.getElementById("task");
const list = document.getElementById("task-list");
const feedback = document.getElementById("feedback");
const filterButtons = document.querySelectorAll("[data-filter]");
let tasks = [];
let filter = "all";

try {
  const saved = JSON.parse(localStorage.getItem(storageKey));
  if (Array.isArray(saved)) tasks = saved;
} catch (error) {
  feedback.textContent = "La liste enregistrée n’a pas pu être chargée.";
}

function saveTasks() {
  try {
    localStorage.setItem(storageKey, JSON.stringify(tasks));
  } catch (error) {
    feedback.textContent = "La sauvegarde locale est indisponible.";
  }
}

function renderTasks() {
  list.textContent = "";
  let visible = 0;
  tasks.forEach(function (task, index) {
    if ((filter === "active" && task.done) || (filter === "done" && !task.done)) return;
    visible++;
    const row = document.createElement("li");
    row.className = task.done ? "task-row done" : "task-row";
    const check = document.createElement("input");
    check.type = "checkbox";
    check.checked = task.done;
    check.setAttribute("aria-label", "Terminer " + task.text);
    check.addEventListener("change", function () {
      task.done = check.checked;
      saveTasks();
      renderTasks();
    });
    const text = document.createElement("span");
    text.textContent = task.text;
    const edit = document.createElement("button");
    edit.type = "button";
    edit.textContent = "Modifier";
    edit.addEventListener("click", function () {
      const value = window.prompt("Modifier la tâche", task.text);
      if (value !== null && value.trim()) {
        task.text = value.trim().slice(0, 160);
        saveTasks();
        renderTasks();
      }
    });
    const remove = document.createElement("button");
    remove.type = "button";
    remove.textContent = "Supprimer";
    remove.addEventListener("click", function () {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });
    row.appendChild(check);
    row.appendChild(text);
    row.appendChild(edit);
    row.appendChild(remove);
    list.appendChild(row);
  });
  const remaining = tasks.filter(function (task) { return !task.done; }).length;
  document.getElementById("remaining").textContent = remaining + " tâche(s) restante(s)";
  document.getElementById("empty").hidden = visible > 0;
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const value = input.value.trim();
  if (!value) {
    feedback.textContent = "Saisissez une tâche non vide.";
    return;
  }
  tasks.push({ text: value, done: false });
  input.value = "";
  feedback.textContent = "";
  filter = "all";
  filterButtons.forEach(function (button) {
    button.setAttribute("aria-pressed", String(button.dataset.filter === filter));
  });
  saveTasks();
  renderTasks();
  input.focus();
});

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filter = button.dataset.filter;
    filterButtons.forEach(function (item) {
      item.setAttribute("aria-pressed", String(item === button));
    });
    renderTasks();
  });
});
renderTasks();
