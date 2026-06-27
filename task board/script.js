let taskId = 0;

function addTask() {
    const taskName = prompt("Enter task name:");

    if (!taskName) return;

    const task = document.createElement("div");

    task.className = "task";
    task.draggable = true;
    task.id = "task-" + taskId++;

    task.innerHTML = `
        <p>${taskName}</p>

        <button onclick="moveTask(this,'progress')">Move ➜</button>

        <button onclick="editTask(this)">Edit</button>

        <button onclick="deleteTask(this)">Delete</button>
    `;

    document.getElementById("todo").appendChild(task);

    enableDrag(task);

    updateCounts();

    saveTasks();
}

function moveTask(button, columnId) {
    const task = button.parentElement;

    document.getElementById(columnId).appendChild(task);

    if (columnId === "progress") {
        button.innerText = "Complete ✔";
        button.setAttribute("onclick", "moveTask(this,'completed')");
    } else {
        button.remove();
    }

    updateCounts();

    saveTasks();
}

function editTask(button) {
    const task = button.parentElement.querySelector("p");

    const newText = prompt("Edit task:", task.innerText);

    if (newText) {
        task.innerText = newText;
    }

    saveTasks();
}

function deleteTask(button) {
    button.parentElement.remove();

    updateCounts();

    saveTasks();
}

function updateCounts() {
    document.getElementById("todo-count").innerText =
        document.getElementById("todo").children.length;

    document.getElementById("progress-count").innerText =
        document.getElementById("progress").children.length;

    document.getElementById("completed-count").innerText =
        document.getElementById("completed").children.length;
}

function enableDrag(task) {

    task.addEventListener("dragstart", () => {
        task.classList.add("dragging");
    });

    task.addEventListener("dragend", () => {
        task.classList.remove("dragging");
        saveTasks();
    });
}

document.querySelectorAll(".task-list").forEach(column => {

    column.addEventListener("dragover", e => {
        e.preventDefault();

        const dragging = document.querySelector(".dragging");

        if (dragging) {
            column.appendChild(dragging);
        }

        updateCounts();
    });

});

function saveTasks() {

    localStorage.setItem("todo", document.getElementById("todo").innerHTML);

    localStorage.setItem("progress", document.getElementById("progress").innerHTML);

    localStorage.setItem("completed", document.getElementById("completed").innerHTML);
}

window.onload = function () {

    document.getElementById("todo").innerHTML =
        localStorage.getItem("todo") || "";

    document.getElementById("progress").innerHTML =
        localStorage.getItem("progress") || "";

    document.getElementById("completed").innerHTML =
        localStorage.getItem("completed") || "";

    document.querySelectorAll(".task").forEach(enableDrag);

    updateCounts();
};