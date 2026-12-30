
// Get HTML Elements
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Load saved tasks
let tasks = [];

try {
    tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    if (!Array.isArray(tasks)) tasks = [];
} catch (error) {
    tasks = [];
}

// Create Task Form
const taskForm = document.createElement("form");

taskForm.style.display = "none";
taskForm.style.marginBottom = "20px";

taskForm.innerHTML = `
    <h3>Add New Task</h3>

    <br>

    <input type="text"
        id="taskTitle"
        placeholder="Enter task title"
        required
        style="width:100%; padding:12px; margin-bottom:12px;">

    <textarea id="taskDescription"
        placeholder="Enter description"
        style="width:100%; padding:12px; margin-bottom:12px;"></textarea>

    <br><br>

    <label>Due Date:</label>
    <input type="date" id="taskDate">

    <br><br>

    <label>Priority:</label>
    <select id="taskPriority">
        <option value="Low">Low</option>
        <option value="Medium" selected>Medium</option>
        <option value="High">High</option>
    </select>

    <br><br>

    <label>Status:</label>
    <select id="taskStatus">
        <option value="To Do">To Do</option>
        <option value="In Progress">In Progress</option>
        <option value="Completed">Completed</option>
    </select>

    <br><br>

    <button type="submit">Save Task</button>
    <button type="button" id="cancelTask">Cancel</button>
`;

taskList.before(taskForm);

// Show Form
addTaskBtn.addEventListener("click", function () {
    taskForm.style.display = "block";
});

// Cancel Form
document.getElementById("cancelTask").addEventListener("click", function () {
    taskForm.reset();
    taskForm.style.display = "none";
});

// Save Task
taskForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const title = document.getElementById("taskTitle").value.trim();
    const description = document.getElementById("taskDescription").value;
    const date = document.getElementById("taskDate").value;
    const priority = document.getElementById("taskPriority").value;
    const status = document.getElementById("taskStatus").value;

    if (title === "") {
        alert("Please enter task title!");
        return;
    }

    const task = {
        id: Date.now(),
        title: title,
        description: description,
        date: date,
        priority: priority,
        status: status
    };

    tasks.push(task);

    saveTasks();

    taskForm.reset();
    taskForm.style.display = "none";

    displayTasks();
});

// Save in Local Storage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Display Tasks
function displayTasks() {

    taskList.innerHTML = "";

    if (tasks.length === 0) {
        taskList.innerHTML = `
            <p id="emptyMessage">
                No tasks available. Add your first task!
            </p>
        `;
    }

    tasks.forEach(function (task) {

        const card = document.createElement("div");

        card.style.padding = "18px";
        card.style.marginBottom = "15px";
        card.style.border = "1px solid #ddd";
        card.style.borderRadius = "10px";

        const title = document.createElement("h3");
        title.textContent = task.title;

        const description = document.createElement("p");
        description.textContent = task.description;

        const details = document.createElement("p");
        details.textContent =
            "Priority: " + task.priority +
            " | Status: " + task.status +
            (task.date ? " | Due: " + task.date : "");

        card.append(title, description, details);
        taskList.appendChild(card);
    });

    updateDashboard();
}

// Dashboard Counting
function updateDashboard() {

    document.getElementById("allTasks").textContent =
        tasks.length;

    document.getElementById("pendingTasks").textContent =
        tasks.filter(task => task.status === "To Do").length;

    document.getElementById("progressTasks").textContent =
        tasks.filter(task => task.status === "In Progress").length;

    document.getElementById("completedTasks").textContent =
        tasks.filter(task => task.status === "Completed").length;
}

// Load Tasks on Page Start
displayTasks();
