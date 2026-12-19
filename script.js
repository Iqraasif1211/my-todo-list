
const taskInput = document.getElementById("taskInput");
const saveBtn = document.getElementById("saveBtn");
const taskList = document.getElementById("taskList");
const emptyMessage = document.getElementById("emptyMessage");

const totalTasks = document.getElementById("totalTasks");
const completedTasks = document.getElementById("completedTasks");
const remainingTasks = document.getElementById("remainingTasks");
let currentFilter = "all";

function updateEmptyMessage() {
    if (taskList.children.length === 0) {
        emptyMessage.style.display = "block";
    } else {
        emptyMessage.style.display = "none";
    }
}

// Save tasks in LocalStorage
function saveTasks() {

    const tasks = [];

    const allTasks = taskList.querySelectorAll("li");

    allTasks.forEach(function (li) {

        const checkbox = li.querySelector('input[type="checkbox"]');
        const taskName = li.querySelector("span");

        tasks.push({
            name: taskName.textContent,
            completed: checkbox.checked
        });

    });

    localStorage.setItem("myTasks", JSON.stringify(tasks));
    updateCounter();
    updateEmptyMessage();

}

// Add new task
function addTask(taskText, completed = false) {

    const li = document.createElement("li");

    // Checkbox
    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = completed;

    // Task name
    const taskName = document.createElement("span");
    taskName.textContent = taskText;

    function updateTaskStyle() {

        if (checkbox.checked) {
            taskName.style.textDecoration = "line-through";
            taskName.style.color = "#999999";
        } else {
            taskName.style.textDecoration = "none";
            taskName.style.color = "#526b55";
        }

    }

    updateTaskStyle();

    checkbox.addEventListener("change", function () {
        updateTaskStyle();
        saveTasks();
    });

    // Edit button
    const editBtn = document.createElement("button");
    editBtn.textContent = "Edit";

    editBtn.addEventListener("click", function () {

        const editInput = document.createElement("input");
        editInput.type = "text";
        editInput.value = taskName.textContent;
        editInput.className = "edit-input";

        const saveEditBtn = document.createElement("button");
        saveEditBtn.textContent = "Save";

        const cancelBtn = document.createElement("button");
        cancelBtn.textContent = "Cancel";

        li.replaceChild(editInput, taskName);

        editBtn.style.display = "none";
        deleteBtn.style.display = "none";

        li.appendChild(saveEditBtn);
        li.appendChild(cancelBtn);

        editInput.focus();

        saveEditBtn.addEventListener("click", function () {

            const updatedTask = editInput.value.trim();

            if (updatedTask === "") {
                alert("Task cannot be empty!");
                return;
            }

            taskName.textContent = updatedTask;

            li.replaceChild(taskName, editInput);

            saveEditBtn.remove();
            cancelBtn.remove();

            editBtn.style.display = "inline-block";
            deleteBtn.style.display = "inline-block";

            saveTasks();

        });

        cancelBtn.addEventListener("click", function () {

            li.replaceChild(taskName, editInput);

            saveEditBtn.remove();
            cancelBtn.remove();

            editBtn.style.display = "inline-block";
            deleteBtn.style.display = "inline-block";

        });

    });

    // Delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";

    deleteBtn.addEventListener("click", function () {

        li.remove();
        saveTasks();

    });

    li.appendChild(checkbox);
    li.appendChild(taskName);
    li.appendChild(editBtn);
    li.appendChild(deleteBtn);

    taskList.appendChild(li);

}

// Save button
saveBtn.addEventListener("click", function () {

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("Please write a task first!");
        return;
    }

    addTask(taskText);

    saveTasks();

    taskInput.value = "";


});

// Enter key
taskInput.addEventListener("keypress", function (event) {

    if (event.key === "Enter") {
        saveBtn.click();
    }

});

// Load saved tasks when page opens
const savedTasks = JSON.parse(localStorage.getItem("myTasks")) || [];

savedTasks.forEach(function (task) {

    addTask(task.name, task.completed);
    updateCounter();
    updateEmptyMessage();

});


function updateCounter() {

    const allTasks = taskList.querySelectorAll("li");

    const completed = taskList.querySelectorAll(
        'input[type="checkbox"]:checked'
    ).length;

    const total = allTasks.length;
    const remaining = total - completed;

    totalTasks.textContent = total;
    completedTasks.textContent = completed;
    remainingTasks.textContent = remaining;

}

function filterTasks() {

    const allTasks = taskList.querySelectorAll("li");

    allTasks.forEach(function (li) {

        const checkbox = li.querySelector('input[type="checkbox"]');

        if (currentFilter === "all") {
            li.style.display = "flex";
        }
        else if (currentFilter === "active") {
            li.style.display = checkbox.checked ? "none" : "flex";
        }
        else if (currentFilter === "completed") {
            li.style.display = checkbox.checked ? "flex" : "none";
        }

    });

}

const filterButtons = document.querySelectorAll(".filter-btn");

filterButtons.forEach(function (button) {

    button.addEventListener("click", function () {

        currentFilter = button.dataset.filter;

        filterButtons.forEach(function (btn) {
            btn.classList.remove("active");
        });

        button.classList.add("active");

        filterTasks();

    });

});