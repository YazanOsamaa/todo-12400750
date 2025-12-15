// File: js/app.js
// Student: Yazan Nasser (12400750)
// This file is intentionally incomplete.
// Your task is to implement the required behaviour using JavaScript and the Fetch API.

// File: js/app.js
// Student: Yazan Nasser (12400750)

// Configuration
const STUDENT_ID = "12400750";
const API_KEY = "nYs43u5f1oGK9";
const API_BASE = "https://portal.almasar101.com/assignment/api";

// DOM elements
const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const statusDiv = document.getElementById("status");
const list = document.getElementById("task-list");

/**
 * Helper to update status message
 */
function setStatus(message, isError = false) {
  if (!statusDiv) return;
  statusDiv.textContent = message || "";
  statusDiv.style.color = isError ? "#d9363e" : "#666666";
}

/**
 * Render a single task in the DOM
 */
function renderTask(task) {
  const li = document.createElement("li");
  li.className = "task-item";
  li.dataset.id = task.id;

  const titleSpan = document.createElement("span");
  titleSpan.className = "task-title";
  titleSpan.textContent = task.title;

  const actionsDiv = document.createElement("div");
  actionsDiv.className = "task-actions";

  const deleteBtn = document.createElement("button");
  deleteBtn.className = "task-delete";
  deleteBtn.textContent = "Delete";

  deleteBtn.addEventListener("click", function () {
    fetch(
      `${API_BASE}/delete.php?stdid=${STUDENT_ID}&key=${API_KEY}&id=${task.id}`
    )
      .then((res) => res.json())
      .then(() => {
        li.remove();
      })
      .catch(() => {
        setStatus("Failed to delete task.", true);
      });
  });

  actionsDiv.appendChild(deleteBtn);
  li.appendChild(titleSpan);
  li.appendChild(actionsDiv);
  list.appendChild(li);
}

/**
 * Load all tasks on page load
 */
document.addEventListener("DOMContentLoaded", function () {
  fetch(`${API_BASE}/get.php?stdid=${STUDENT_ID}&key=${API_KEY}`)
    .then((response) => response.json())
    .then((data) => {
      list.innerHTML = "";
      if (data.tasks && Array.isArray(data.tasks)) {
        data.tasks.forEach((task) => {
          renderTask(task);
        });
      }
    })
    .catch(() => {
      setStatus("Failed to load tasks.", true);
    });
});

/**
 * Add new task
 */
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = input.value.trim();
    if (!title) return;

    fetch(`${API_BASE}/add.php?stdid=${STUDENT_ID}&key=${API_KEY}`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title }),
    })
      .then((response) => response.json())
      .then((data) => {
        if (data.task) {
          renderTask(data.task);
          input.value = "";
          setStatus("Task added successfully.");
        }
      })
      .catch(() => {
        setStatus("Failed to add task.", true);
      });
  });
}
