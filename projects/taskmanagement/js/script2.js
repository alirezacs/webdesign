
const API_URL = "http://localhost:3000/tasks";

let tasks = [];

const taskList = document.getElementById("taskList");
const taskModal = document.getElementById("taskModal");
const taskForm = document.getElementById("taskForm");

// GET: Fetch all tasks
async function getTasks() {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Failed to fetch tasks");
        }

        tasks = await response.json();
        renderTasks();

    } catch (error) {
        console.error(error);
        taskList.textContent = "Unable to load tasks.";
    }
}

// Render tasks
function renderTasks() {
    const search = document.getElementById("searchInput")
        .value.toLowerCase();

    const statusFilter =
        document.getElementById("statusFilter").value;

    const priorityFilter =
        document.getElementById("priorityFilter").value;

    const filteredTasks = tasks.filter(task => {
        return (
            (task.title.toLowerCase().includes(search) ||
             task.description.toLowerCase().includes(search)) &&
            (!statusFilter || task.status === statusFilter) &&
            (!priorityFilter || task.priority === priorityFilter)
        );
    });

    taskList.innerHTML = "";

    if (!filteredTasks.length) {
        taskList.innerHTML = `
            <div class="empty-state">
                <h3>No tasks found</h3>
                <p>Add a new task or change your filters.</p>
            </div>
        `;
    }

    filteredTasks.forEach(task => {
        const card = document.createElement("div");
        card.className = "task-card";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description || "No description";

        const meta = document.createElement("div");
        meta.className = "task-meta";

        const priority = document.createElement("span");
        priority.className =
            `badge priority-${task.priority.toLowerCase()}`;
        priority.textContent = task.priority;

        const status = document.createElement("span");
        status.className =
            `badge status-${task.status.toLowerCase().replace(" ", "-")}`;
        status.textContent = task.status;

        meta.append(priority, status);

        const actions = document.createElement("div");
        actions.className = "task-actions";

        const editBtn = document.createElement("button");
        editBtn.className = "edit-btn";
        editBtn.textContent = "Edit";
        editBtn.addEventListener("click", () => openModal(task.id));

        const deleteBtn = document.createElement("button");
        deleteBtn.className = "delete-btn";
        deleteBtn.textContent = "Delete";
        deleteBtn.addEventListener("click", () => deleteTask(task.id));

        actions.append(editBtn, deleteBtn);
        card.append(title, description, meta, actions);

        taskList.appendChild(card);
    });

    updateStats();
}

// Update statistics
function updateStats() {
    document.getElementById("totalTasks").textContent = tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(t => t.status === "Pending").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(t => t.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(t => t.status === "Completed").length;
}

// Open modal
function openModal(id = null) {
    taskForm.reset();
    document.getElementById("taskId").value = "";

    if (id !== null) {
        const task = tasks.find(t => String(t.id) === String(id));

        if (!task) return;

        document.getElementById("modalTitle").textContent = "Edit Task";
        document.getElementById("taskId").value = task.id;
        document.getElementById("title").value = task.title;
        document.getElementById("description").value = task.description;
        document.getElementById("priority").value = task.priority;
        document.getElementById("status").value = task.status;
    } else {
        document.getElementById("modalTitle").textContent = "Add New Task";
    }

    taskModal.style.display = "flex";
}

// Close modal
function closeModal() {
    taskModal.style.display = "none";
}

// POST / PUT: Save task
taskForm.addEventListener("submit", async function(e) {
    e.preventDefault();

    const id = document.getElementById("taskId").value;

    const taskData = {
        title: document.getElementById("title").value.trim(),
        description: document.getElementById("description").value.trim(),
        priority: document.getElementById("priority").value,
        status: document.getElementById("status").value
    };

    try {
        const response = await fetch(
            id ? `${API_URL}/${id}` : API_URL,
            {
                method: id ? "PUT" : "POST",
                headers: {
                    "Content-Type": "application/json"
                },
                body: JSON.stringify(taskData)
            }
        );

        if (!response.ok) {
            throw new Error("Failed to save task");
        }

        closeModal();
        await getTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to save task.");
    }
});

// DELETE: Remove task
async function deleteTask(id) {
    if (!confirm("Are you sure you want to delete this task?")) {
        return;
    }

    try {
        const response = await fetch(`${API_URL}/${id}`, {
            method: "DELETE"
        });

        if (!response.ok) {
            throw new Error("Failed to delete task");
        }

        await getTasks();

    } catch (error) {
        console.error(error);
        alert("Unable to delete task.");
    }
}

// Search event
document.getElementById("searchInput")
    .addEventListener("input", renderTasks);

// Filter events
document.getElementById("statusFilter")
    .addEventListener("change", renderTasks);

document.getElementById("priorityFilter")
    .addEventListener("change", renderTasks);

// Add task event
document.querySelector(".header .btn-primary")
    .addEventListener("click", () => openModal());

// Close modal event
document.querySelector(".close-btn")
    .addEventListener("click", closeModal);

document.querySelector(".modal-actions .btn-secondary")
    .addEventListener("click", closeModal);

taskModal.addEventListener("click", function(e) {
    if (e.target === taskModal) {
        closeModal();
    }
});

// Initial load
getTasks();
