// Select elements
const form = document.querySelector(".task-form");
const input = document.querySelector(".task-form input");
const taskList = document.querySelector(".task-list");

// Load tasks from localStorage
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Save tasks to localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Render tasks
function renderTasks() {
  taskList.innerHTML = "";
  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("d-flex", "justify-content-between", "align-items-center", "border", "rounded", "p-2", "mb-2");

    li.innerHTML = `
      <span class="task-text" style="${task.completed ? 'text-decoration: line-through; color: gray;' : ''}">
        ${task.text}
      </span>
      <div class="actions">
          <button class="btn btn-success btn-sm me-1">&#10003;</button>
          <button class="btn btn-warning btn-sm me-1">&#9998;</button>
          <button class="btn btn-danger btn-sm">&#10007;</button>
      </div>
    `;

    taskList.appendChild(li);
  });
}

// Initial render
renderTasks();

// Handle form submit
form.addEventListener("submit", (e) => {
  e.preventDefault();

  const taskText = input.value.trim();
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // Add new task
  tasks.push({ text: taskText, completed: false });
  saveTasks();
  renderTasks();

  input.value = "";
});

// Handle task actions (complete, edit, delete)
taskList.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  const index = Array.from(taskList.children).indexOf(li);

  // ✅ Mark complete
  if (e.target.classList.contains("btn-success")) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    renderTasks();
  }

  // ✏️ Edit task
  if (e.target.classList.contains("btn-warning")) {
    const span = li.querySelector(".task-text");
    const oldText = tasks[index].text;

    // Create input field
    const inputEdit = document.createElement("input");
    inputEdit.type = "text";
    inputEdit.value = oldText;
    inputEdit.className = "form-control form-control-sm";
    inputEdit.style.maxWidth = "70%";

    // Replace text with input
    li.replaceChild(inputEdit, span);
    inputEdit.focus();

    // Save on Enter or blur
    inputEdit.addEventListener("keydown", (event) => {
      if (event.key === "Enter") finishEdit(index, inputEdit.value.trim());
      if (event.key === "Escape") renderTasks(); // cancel edit
    });

    inputEdit.addEventListener("blur", () => finishEdit(index, inputEdit.value.trim()));
  }

  // ❌ Delete task
  if (e.target.classList.contains("btn-danger")) {
    tasks.splice(index, 1);
    saveTasks();
    renderTasks();
  }
});

// Save edited text
function finishEdit(index, newText) {
  if (!newText) {
    tasks.splice(index, 1);
  } else {
    tasks[index].text = newText;
  }
  saveTasks();
  renderTasks();
}
