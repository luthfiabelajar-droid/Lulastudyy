const STORAGE_KEY = "lulastudy_tasks_v1";
const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");
const emptyState = document.getElementById("emptyState");
const doneCount = document.getElementById("doneCount");
const taskCount = document.getElementById("taskCount");

let tasks = [];
try {
  const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]");
  if (Array.isArray(saved)) tasks = saved;
} catch (error) {
  tasks = [];
}

function saveTasks() {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks)); }
  catch (error) { console.warn("Penyimpanan lokal tidak tersedia.", error); }
}

function renderTasks() {
  taskList.replaceChildren();
  tasks.forEach((task, index) => {
    const item = document.createElement("li");
    item.className = "task-item" + (task.done ? " done" : "");
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = Boolean(task.done);
    checkbox.setAttribute("aria-label", "Tandai target selesai");
    checkbox.addEventListener("change", () => {
      tasks[index].done = checkbox.checked;
      saveTasks();
      renderTasks();
    });
    const label = document.createElement("span");
    label.textContent = task.text;
    const remove = document.createElement("button");
    remove.type = "button";
    remove.className = "delete";
    remove.textContent = "Hapus";
    remove.addEventListener("click", () => {
      tasks.splice(index, 1);
      saveTasks();
      renderTasks();
    });
    item.append(checkbox, label, remove);
    taskList.append(item);
  });
  emptyState.hidden = tasks.length > 0;
  taskCount.textContent = tasks.length;
  doneCount.textContent = tasks.filter(task => task.done).length;
}

taskForm.addEventListener("submit", event => {
  event.preventDefault();
  const text = taskInput.value.trim();
  if (!text) return;
  tasks.push({ text, done: false });
  taskInput.value = "";
  saveTasks();
  renderTasks();
  taskInput.focus();
});

let remaining = 25 * 60;
let interval = null;
const timerDisplay = document.getElementById("timer");
const minutesDisplay = document.getElementById("minutes");
const startButton = document.getElementById("startTimer");
const resetButton = document.getElementById("resetTimer");

function updateTimer() {
  const minutes = Math.floor(remaining / 60);
  const seconds = remaining % 60;
  timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
  minutesDisplay.textContent = minutes;
}

startButton.addEventListener("click", () => {
  if (interval) {
    clearInterval(interval);
    interval = null;
    startButton.textContent = "Lanjut";
    return;
  }
  if (remaining <= 0) remaining = 25 * 60;
  startButton.textContent = "Jeda";
  interval = setInterval(() => {
    remaining -= 1;
    updateTimer();
    if (remaining <= 0) {
      clearInterval(interval);
      interval = null;
      startButton.textContent = "Mulai lagi";
      alert("Sesi fokus selesai. Hebat, kamu sudah berusaha! 🌷");
    }
  }, 1000);
});

resetButton.addEventListener("click", () => {
  if (interval) clearInterval(interval);
  interval = null;
  remaining = 25 * 60;
  startButton.textContent = "Mulai";
  updateTimer();
});

renderTasks();
updateTimer();
