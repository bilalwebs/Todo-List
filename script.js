// Task management with backend API
let tasks = [];
let editingTaskId = null;
const API_URL = "http://localhost:3000/api/tasks";

// Initialize on page load
document.addEventListener("DOMContentLoaded", () => {
  loadTasks();
  setupEventListeners();
});

function setupEventListeners() {
  // Allow Enter key to add task
  document.getElementById("taskInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      addTask();
    }
  });

  // Allow Enter key to save edit
  document.getElementById("editInput").addEventListener("keypress", (e) => {
    if (e.key === "Enter") {
      saveEdit();
    }
  });
}

async function addTask() {
  const input = document.getElementById("taskInput");
  const taskText = input.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  try {
    const response = await fetch(API_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: taskText }),
    });

    if (!response.ok) {
      throw new Error("Failed to add task");
    }

    input.value = "";
    input.focus();
    loadTasks();
  } catch (error) {
    console.error("Error adding task:", error);
    alert("Failed to add task. Please try again.");
  }
}

async function deleteTask(id) {
  if (confirm("Are you sure you want to delete this task?")) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to delete task");
      }

      loadTasks();
    } catch (error) {
      console.error("Error deleting task:", error);
      alert("Failed to delete task. Please try again.");
    }
  }
}

async function toggleTask(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ completed: !task.completed }),
      });

      if (!response.ok) {
        throw new Error("Failed to update task");
      }

      loadTasks();
    } catch (error) {
      console.error("Error updating task:", error);
      alert("Failed to update task. Please try again.");
    }
  }
}

function openEditModal(id) {
  const task = tasks.find((t) => t.id === id);
  if (task) {
    editingTaskId = id;
    document.getElementById("editInput").value = task.text;
    document.getElementById("editModal").classList.add("active");
    document.getElementById("editInput").focus();
  }
}

function closeEditModal() {
  document.getElementById("editModal").classList.remove("active");
  editingTaskId = null;
}

async function saveEdit() {
  const newText = document.getElementById("editInput").value.trim();

  if (newText === "") {
    alert("Task cannot be empty!");
    return;
  }

  try {
    const response = await fetch(`${API_URL}/${editingTaskId}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ text: newText }),
    });

    if (!response.ok) {
      throw new Error("Failed to update task");
    }

    closeEditModal();
    loadTasks();
  } catch (error) {
    console.error("Error updating task:", error);
    alert("Failed to update task. Please try again.");
  }
}

async function clearCompleted() {
  const completedCount = tasks.filter((t) => t.completed).length;

  if (completedCount === 0) {
    alert("No completed tasks to clear!");
    return;
  }

  if (confirm(`Delete ${completedCount} completed task(s)?`)) {
    try {
      const response = await fetch(API_URL, {
        method: "DELETE",
      });

      if (!response.ok) {
        throw new Error("Failed to clear completed tasks");
      }

      loadTasks();
    } catch (error) {
      console.error("Error clearing completed tasks:", error);
      alert("Failed to clear completed tasks. Please try again.");
    }
  }
}

function renderTasks() {
  const taskList = document.getElementById("taskList");
  const emptyState = document.getElementById("emptyState");

  taskList.innerHTML = "";

  if (tasks.length === 0) {
    emptyState.style.display = "block";
    updateStats();
    return;
  }

  emptyState.style.display = "none";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.className = `task-item ${task.completed ? "completed" : ""}`;
    li.innerHTML = `
      <input
        type="checkbox"
        class="checkbox"
        ${task.completed ? "checked" : ""}
        onchange="toggleTask(${task.id})"
      />
      <span class="task-text">${escapeHtml(task.text)}</span>
      <div class="task-actions">
        <button class="edit-btn" onclick="openEditModal(${task.id})">Edit</button>
        <button class="delete-btn" onclick="deleteTask(${task.id})">Delete</button>
      </div>
    `;
    taskList.appendChild(li);
  });

  updateStats();
}

function updateStats() {
  const totalTasks = tasks.length;
  const completedTasks = tasks.filter((t) => t.completed).length;
  const remainingTasks = totalTasks - completedTasks;

  document.getElementById("totalTasks").textContent = totalTasks;
  document.getElementById("completedTasks").textContent = completedTasks;
  document.getElementById("remainingTasks").textContent = remainingTasks;
}

// Backend API functions
async function loadTasks() {
  try {
    const response = await fetch(API_URL);
    if (!response.ok) {
      throw new Error("Failed to load tasks");
    }
    tasks = await response.json();
    renderTasks();
  } catch (error) {
    console.error("Error loading tasks:", error);
    alert("Failed to load tasks. Make sure the server is running.");
  }
}

// Helper function to escape HTML and prevent XSS
function escapeHtml(text) {
  const map = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;",
  };
  return text.replace(/[&<>"']/g, (m) => map[m]);
}

// Close modal when clicking outside
document.addEventListener("click", (e) => {
  const modal = document.getElementById("editModal");
  if (e.target === modal) {
    closeEditModal();
  }
});
