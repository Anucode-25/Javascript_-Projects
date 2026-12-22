const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Display tasks
function displayTasks() {
    taskList.innerHTML = "";

    tasks.forEach((task, index) => {
        const item = document.createElement("div");
        item.className = "task-item d-flex justify-content-between align-items-center";

        const leftGroup = document.createElement("div");
        leftGroup.className = "d-flex align-items-center gap-3";

        const statusIcon = document.createElement("i");
        statusIcon.className = task.completed
            ? "bi bi-check-circle text-success status-icon"
            : "bi bi-circle-fill text-secondary status-icon";
        statusIcon.addEventListener("click", function () {
            completeTask(index);
        });

        const span = document.createElement("span");
        span.textContent = task.text;
        span.className = task.completed ? "task-text completed" : "task-text";

        leftGroup.appendChild(statusIcon);
        leftGroup.appendChild(span);

        // Edit button
        const editBtn = document.createElement("button");
        editBtn.innerHTML = '<i class="bi bi-pencil"></i>';
        editBtn.className = "btn btn-sm btn-link text-secondary p-1 me-1";
        editBtn.title = "Edit";
        editBtn.addEventListener("click", function () {
            editTask(index);
        });

        // Delete button
        const deleteBtn = document.createElement("button");
        deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';
        deleteBtn.className = "btn btn-sm btn-link text-danger p-1";
        deleteBtn.title = "Delete";
        deleteBtn.addEventListener("click", function () {
            deleteTask(index);
        });

        const buttonGroup = document.createElement("div");
        buttonGroup.appendChild(editBtn);
        buttonGroup.appendChild(deleteBtn);

        item.appendChild(leftGroup);
        item.appendChild(buttonGroup);
        taskList.appendChild(item);
    });

    updateCounts();
}

// Add task
function addTask() {
    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    taskInput.value = "";
    saveTasks();
    displayTasks();
}

// Complete task
function completeTask(index) {
    tasks[index].completed = !tasks[index].completed;
    saveTasks();
    displayTasks();
}

// Edit task
function editTask(index) {
    const updatedText = prompt("Edit your task:", tasks[index].text);
    if (updatedText !== null && updatedText.trim() !== "") {
        tasks[index].text = updatedText.trim();
        saveTasks();
        displayTasks();
    }
}

// Delete task
function deleteTask(index) {
    tasks.splice(index, 1);
    saveTasks();
    displayTasks();
}

// Save tasks
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Update counts
function updateCounts() {
    const total = tasks.length;
    const completed = tasks.filter(task => task.completed).length;

    document.getElementById("totalTasks").textContent = total;
    document.getElementById("completedTasks").textContent = completed;
    document.getElementById("pendingTasks").textContent = total - completed;
}

// Add button event
addBtn.addEventListener("click", addTask);

// Enter key event
taskInput.addEventListener("keypress", function (event) {
    if (event.key === "Enter") {
        addTask();
    }
});

// Display saved tasks
displayTasks();