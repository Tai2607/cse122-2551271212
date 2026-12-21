/**
 * EX16 — Interactive script (CSE122 Web Programming)
 */
"use strict";

const STORAGE_KEY = "cse122_ex16_todos";

const DEFAULT_TODOS = [
  { id: 1, text: "Đọc chương HTML5 cơ bản", completed: true },
  { id: 2, text: "Làm bài tập CSS Grid", completed: false },
  { id: 3, text: "Quay video OBS nộp bài", completed: false },
];

const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");
const todoCounter = document.getElementById("todo-counter");

function loadTodos() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) {
        return parsed;
      }
    }
  } catch {
    // Bỏ qua lỗi đọc localStorage
  }
  return DEFAULT_TODOS.map((item) => ({ ...item }));
}

let todos = loadTodos();

function saveTodos() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
  } catch {
    // Bỏ qua lỗi lưu localStorage
  }
}

function updateCounter() {
  const remaining = todos.filter((item) => !item.completed).length;
  if (todos.length === 0) {
    todoCounter.textContent = "Chưa có công việc nào trong danh sách";
  } else if (remaining === 0) {
    todoCounter.textContent = "Tất cả công việc đã hoàn thành!";
  } else {
    todoCounter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
  }
}

function renderTodos() {
  todoList.innerHTML = "";

  if (todos.length === 0) {
    const emptyLi = document.createElement("li");
    emptyLi.className = "todo-empty";
    emptyLi.textContent = "Danh sách đang trống. Hãy thêm công việc mới!";
    todoList.appendChild(emptyLi);
    updateCounter();
    return;
  }

  todos.forEach((todo) => {
    const li = document.createElement("li");
    li.className = `todo-item${todo.completed ? " is-completed" : ""}`;
    li.dataset.id = String(todo.id);

    const label = document.createElement("label");
    label.className = "todo-label";

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "todo-checkbox";
    checkbox.checked = todo.completed;
    checkbox.setAttribute("aria-label", `Đánh dấu hoàn thành: ${todo.text}`);

    const textSpan = document.createElement("span");
    textSpan.className = "todo-text";
    textSpan.textContent = todo.text;

    label.appendChild(checkbox);
    label.appendChild(textSpan);

    const deleteBtn = document.createElement("button");
    deleteBtn.type = "button";
    deleteBtn.className = "btn-delete";
    deleteBtn.textContent = "Xoá";

    li.appendChild(label);
    li.appendChild(deleteBtn);
    todoList.appendChild(li);
  });

  updateCounter();
}

function addTodo(text) {
  const cleanText = text.trim();
  if (!cleanText) return;

  todos.push({
    id: Date.now(),
    text: cleanText,
    completed: false,
  });

  saveTodos();
  renderTodos();
  todoInput.value = "";
  todoInput.focus();
}

function toggleTodo(id) {
  todos = todos.map((item) =>
    item.id === id ? { ...item, completed: !item.completed } : item
  );
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  todos = todos.filter((item) => item.id !== id);
  saveTodos();
  renderTodos();
}

todoForm.addEventListener("submit", (event) => {
  event.preventDefault();
  addTodo(todoInput.value);
});

todoList.addEventListener("click", (event) => {
  const itemEl = event.target.closest(".todo-item");
  if (!itemEl) return;

  const id = Number(itemEl.dataset.id);
  if (event.target.classList.contains("btn-delete")) {
    deleteTodo(id);
  }
});

todoList.addEventListener("change", (event) => {
  if (!event.target.classList.contains("todo-checkbox")) return;
  const itemEl = event.target.closest(".todo-item");
  if (!itemEl) return;
  toggleTodo(Number(itemEl.dataset.id));
});

renderTodos();
