const searchInput = document.getElementById("searchInput");
const addBtn = document.getElementById("addBtn");
const todoList = document.getElementById("todoList");
const themeBtn = document.getElementById("themeBtn");

let todos = [
  { text: "NOTE #1", done: false },
  { text: "NOTE #2", done: true },
  { text: "NOTE #3", done: false },
];

function renderTodos(filter = "") {
  todoList.innerHTML = "";
  todos
    .filter(t => t.text.toLowerCase().includes(filter.toLowerCase()))
    .forEach((todo, i) => {
      const li = document.createElement("li");
      li.className = todo.done ? "completed" : "";
      li.innerHTML = `
        <div>
          <input type="checkbox" ${todo.done ? "checked" : ""} onchange="toggleDone(${i})">
          <span>${todo.text}</span>
        </div>
        <div class="icons">
          <button onclick="editTodo(${i})">✏️</button>
          <button onclick="deleteTodo(${i})">🗑️</button>
        </div>
      `;
      todoList.appendChild(li);
    });
}

function addTodo() {
  const value = searchInput.value.trim();
  if (value) {
    todos.push({ text: value, done: false });
    searchInput.value = "";
    renderTodos();
  }
}

function deleteTodo(i) {
  todos.splice(i, 1);
  renderTodos();
}

function editTodo(i) {
  const newText = prompt("Edit note:", todos[i].text);
  if (newText) {
    todos[i].text = newText;
    renderTodos();
  }
}

function toggleDone(i) {
  todos[i].done = !todos[i].done;
  renderTodos();
}

searchInput.addEventListener("input", e => renderTodos(e.target.value));
addBtn.addEventListener("click", addTodo);

themeBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark");
  themeBtn.textContent = document.body.classList.contains("dark") ? "☀️" : "🌙";
});

renderTodos();
