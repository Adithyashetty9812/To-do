// Load tasks from local storage when page opens
function loadTasks() {
  const tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.forEach(task => {
    createTaskElement(task.text, task.done);
  });
}

// Save all current tasks to local storage
function saveTasks() {
  const items = document.querySelectorAll("#taskList li");
  const tasks = [];
  items.forEach(item => {
    tasks.push({
      text: item.querySelector("span").textContent,
      done: item.classList.contains("done")
    });
  });
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Create a task element on the page
function createTaskElement(text, isDone = false) {
  const li = document.createElement("li");
  if (isDone) li.classList.add("done");

  const span = document.createElement("span");
  span.textContent = text;
  span.onclick = function () {
    li.classList.toggle("done");
    saveTasks();
  };

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "✕";
  deleteBtn.className = "delete-btn";
  deleteBtn.onclick = function () {
    li.remove();
    saveTasks();
  };

  li.appendChild(span);
  li.appendChild(deleteBtn);
  document.getElementById("taskList").appendChild(li);
}

// Add new task
function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  createTaskElement(taskText);
  saveTasks();
  input.value = "";
}

// Press Enter to add task
document.addEventListener("DOMContentLoaded", function () {
  loadTasks(); // Load saved tasks when page opens

  document.getElementById("taskInput").addEventListener("keypress", function (e) {
    if (e.key === "Enter") {
      addTask();
    }
  });
});