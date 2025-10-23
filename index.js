const addBtn = document.getElementById("addBtn");
const taskInput = document.getElementById("taskInput");
const taskList = document.getElementById("taskList");

// Load tasks from localStorage on startup
window.addEventListener("load", loadTasks);

addBtn.addEventListener("click", addTask);
taskInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

function addTask() {
  const taskText = taskInput.value.trim();
  if (taskText === "") return;

  const task = {
    text: taskText,
    completed: false
  };

  createTaskElement(task);
  saveTask(task);
  taskInput.value = "";
}

// Create and append the visual task element
function createTaskElement(task) {
  const li = document.createElement("li");
  const checkbox = document.createElement("input");
  const span = document.createElement("span");

  checkbox.type = "checkbox";
  checkbox.classList.add("task-checkbox");
  checkbox.checked = task.completed;
  span.textContent = task.text;

  li.appendChild(checkbox);
  li.appendChild(span);
  if (task.completed) li.classList.add("completed");
  taskList.appendChild(li);

  // Checkbox toggle updates storage
  checkbox.addEventListener("change", () => {
    li.classList.toggle("completed", checkbox.checked);
    updateStorage();
  });
}

// Save a new task to localStorage
function saveTask(task) {
  const tasks = getTasks();
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Retrieve tasks array from storage
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

// Update storage after any change (toggle or delete)
function updateStorage() {
  const tasks = [];
  document.querySelectorAll("#taskList li").forEach((li) => {
    const text = li.querySelector("span").textContent;
    const completed = li.querySelector(".task-checkbox").checked;
    tasks.push({ text, completed });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Load saved tasks when the page opens
function loadTasks() {
  const tasks = getTasks();
  tasks.forEach(createTaskElement);
}



// Get the duck element
const duck = document.getElementById('duck');

// Create an audio object for the quack sound
const quackSound = new Audio('./assets/sounds/quack_5.mp3');

// When the duck is clicked, play the sound
duck.addEventListener('click', () => {
  quackSound.currentTime = 0; // rewind to start (in case it's clicked fast)
  quackSound.play();
});