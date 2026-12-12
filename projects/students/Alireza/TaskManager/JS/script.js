// گرفتن عناصر از صفحه
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const counter = document.getElementById("counter");
const empty = document.getElementById("empty");
const filterButtons = document.querySelectorAll(".filter");

// کارها از حافظه مرورگر خوانده می‌شوند (اگر نبود، آرایه خالی)
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ذخیره در حافظه مرورگر
function save() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// نمایش لیست کارها
function render() {
  list.innerHTML = "";

  const visible = tasks.filter(function (task) {
    if (currentFilter === "active") return !task.done;
    if (currentFilter === "done") return task.done;
    return true;
  });

  visible.forEach(function (task) {
    const li = document.createElement("li");
    li.className = "task" + (task.done ? " done" : "");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", function () {
      task.done = checkbox.checked;
      save();
      render();
    });

    const text = document.createElement("span");
    text.textContent = task.text;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "✕";
    del.setAttribute("aria-label", "حذف کار");
    del.addEventListener("click", function () {
      tasks = tasks.filter(function (t) { return t.id !== task.id; });
      save();
      render();
    });

    li.append(checkbox, text, del);
    list.appendChild(li);
  });

  const remaining = tasks.filter(function (t) { return !t.done; }).length;
  counter.textContent = remaining.toLocaleString("fa-IR") + " کار باقی مانده";
  empty.hidden = visible.length > 0;
}

// افزودن کار جدید
form.addEventListener("submit", function (event) {
  event.preventDefault();
  const value = input.value.trim();
  if (value === "") return;

  tasks.push({ id: Date.now(), text: value, done: false });
  input.value = "";
  save();
  render();
});

// تغییر فیلتر
filterButtons.forEach(function (btn) {
  btn.addEventListener("click", function () {
    currentFilter = btn.dataset.filter;
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    btn.classList.add("active");
    render();
  });
});

render();
