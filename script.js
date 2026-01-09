let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const taskName = input.value.trim();

    if (taskName === "") {
        alert("Please enter a task");
        return;
    }

    tasks.push({
        name: taskName,
        completed: false
    });

    input.value = "";
}

// Show ALL tasks with status
function showAllTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    if (tasks.length === 0) {
        list.innerHTML = "<li>No tasks available</li>";
        return;
    }

    tasks.forEach(task => {
        const li = document.createElement("li");

        li.innerHTML = `
            ${task.name} -
            <span class="${task.completed ? "completed" : "pending"}">
                ${task.completed ? "Completed" : "Pending"}
            </span>
        `;

        list.appendChild(li);
    });
}
