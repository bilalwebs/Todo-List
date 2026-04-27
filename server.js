const express = require("express");
const cors = require("cors");
const bodyParser = require("body-parser");
const path = require("path");
const fs = require("fs");

const app = express();
const PORT = process.env.PORT || 3000;
const TASKS_FILE = path.join(__dirname, "tasks.json");

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(express.static(__dirname));

// Initialize tasks file if it doesn't exist
function initializeTasksFile() {
  if (!fs.existsSync(TASKS_FILE)) {
    fs.writeFileSync(TASKS_FILE, JSON.stringify([], null, 2));
  }
}

// Get all tasks
app.get("/api/tasks", (req, res) => {
  try {
    const data = fs.readFileSync(TASKS_FILE, "utf8");
    const tasks = JSON.parse(data);
    res.json(tasks);
  } catch (error) {
    console.error("Error reading tasks:", error);
    res.status(500).json({ error: "Failed to read tasks" });
  }
});

// Add a new task
app.post("/api/tasks", (req, res) => {
  try {
    const { text } = req.body;

    if (!text || text.trim() === "") {
      return res.status(400).json({ error: "Task text is required" });
    }

    const data = fs.readFileSync(TASKS_FILE, "utf8");
    const tasks = JSON.parse(data);

    const newTask = {
      id: Date.now(),
      text: text.trim(),
      completed: false,
      createdAt: new Date().toLocaleString(),
    };

    tasks.push(newTask);
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));

    res.status(201).json(newTask);
  } catch (error) {
    console.error("Error adding task:", error);
    res.status(500).json({ error: "Failed to add task" });
  }
});

// Update a task
app.put("/api/tasks/:id", (req, res) => {
  try {
    const { id } = req.params;
    const { text, completed } = req.body;

    const data = fs.readFileSync(TASKS_FILE, "utf8");
    let tasks = JSON.parse(data);

    const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));

    if (taskIndex === -1) {
      return res.status(404).json({ error: "Task not found" });
    }

    if (text !== undefined) {
      const trimmedText = text.trim();
      if (trimmedText === "") {
        return res.status(400).json({ error: "Task text cannot be empty" });
      }
      tasks[taskIndex].text = trimmedText;
    }

    if (completed !== undefined) {
      tasks[taskIndex].completed = completed;
    }

    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));
    res.json(tasks[taskIndex]);
  } catch (error) {
    console.error("Error updating task:", error);
    res.status(500).json({ error: "Failed to update task" });
  }
});

// Delete a task
app.delete("/api/tasks/:id", (req, res) => {
  try {
    const { id } = req.params;

    const data = fs.readFileSync(TASKS_FILE, "utf8");
    let tasks = JSON.parse(data);

    const taskIndex = tasks.findIndex((t) => t.id === parseInt(id));

    if (taskIndex === -1) {
      return res.status(404).json({ error: "Task not found" });
    }

    const deletedTask = tasks.splice(taskIndex, 1)[0];
    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));

    res.json(deletedTask);
  } catch (error) {
    console.error("Error deleting task:", error);
    res.status(500).json({ error: "Failed to delete task" });
  }
});

// Delete all completed tasks
app.delete("/api/tasks", (req, res) => {
  try {
    const data = fs.readFileSync(TASKS_FILE, "utf8");
    let tasks = JSON.parse(data);

    const initialCount = tasks.length;
    tasks = tasks.filter((task) => !task.completed);
    const deletedCount = initialCount - tasks.length;

    fs.writeFileSync(TASKS_FILE, JSON.stringify(tasks, null, 2));

    res.json({
      message: `${deletedCount} completed task(s) deleted`,
      deletedCount: deletedCount,
    });
  } catch (error) {
    console.error("Error clearing completed tasks:", error);
    res.status(500).json({ error: "Failed to clear completed tasks" });
  }
});

// Serve index.html for the root route
app.get("/", (req, res) => {
  res.sendFile(path.join(__dirname, "index.html"));
});

// Initialize and start server
initializeTasksFile();

app.listen(PORT, () => {
  console.log(`🚀 To-Do List Server is running on http://localhost:${PORT}`);
  console.log(`📁 Tasks are stored in: ${TASKS_FILE}`);
});
