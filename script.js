const taskInput = document.getElementById("taskText");
const addButton = document.getElementById("addTask");
const taskList = document.getElementById("tasks");
const filterButtons = document.querySelectorAll(".filters button");

let taskData = JSON.parse(localStorage.getItem("taskData")) || [];
let filterMode = "all";

function saveData() {
    localStorage.setItem("taskData", JSON.stringify(taskData));
}

function displayTasks() {

    taskList.innerHTML = "";

    let displayList = taskData.filter(task => {

        if (filterMode === "active") {
            return !task.completed;
        }

        if (filterMode === "completed") {
            return task.completed;
        }

        return true;
    });

    displayList.forEach(task => {

        const li = document.createElement("li");
        li.className = "task-item";

        li.innerHTML = `
            <div class="${task.completed ? "completed" : ""}">
                ${task.name}
            </div>

            <div class="actions">
                <button class="toggle" data-id="${task.id}">
                    ${task.completed ? "Undo" : "Complete"}
                </button>

                <button class="edit" data-id="${task.id}">
                    Edit
                </button>

                <button class="remove" data-id="${task.id}">
                    Delete
                </button>
            </div>
        `;

        taskList.appendChild(li);
    });
}

addButton.addEventListener("click", () => {

    let value = taskInput.value.trim();

    if (value === "") {
        alert("Enter a task");
        return;
    }

    taskData.push({
        id: Date.now(),
        name: value,
        completed: false
    });

    taskInput.value = "";

    saveData();
    displayTasks();
});

taskList.addEventListener("click", (event) => {

    let id = Number(event.target.dataset.id);

    if (event.target.classList.contains("remove")) {

        taskData = taskData.filter(task => task.id !== id);
    }

    if (event.target.classList.contains("toggle")) {

        taskData.forEach(task => {

            if (task.id === id) {
                task.completed = !task.completed;
            }
        });
    }

    if (event.target.classList.contains("edit")) {

        let task = taskData.find(task => task.id === id);

        let updated = prompt("Edit Task", task.name);

        if (updated && updated.trim() !== "") {
            task.name = updated.trim();
        }
    }

    saveData();
    displayTasks();
});

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        filterMode = button.dataset.filter;

        displayTasks();
    });
});

displayTasks();