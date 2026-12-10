
let tasks = [];

function addTask() {
    const input = document.getElementById("taskInput");
    const task = input.value.trim();

    if (task === "") {
        alert("Please enter a task!");
        return;
    }

    tasks.push({
        name: task,
        completed: false
    });

    input.value = "";
    displayTasks();
}

function displayTasks() {
    const list = document.getElementById("taskList");
    list.innerHTML = "";

    tasks.forEach((task, index) => {
        const li = document.createElement("li");

        if (task.completed) {
            li.classList.add("completed");
        }

        const span = document.createElement("span");
        span.textContent = task.name;

        span.onclick = () => {
            tasks[index].completed = !tasks[index].completed;
            displayTasks();
        };

        const button = document.createElement("button");
        button.textContent = "Delete";

        button.onclick = () => {
            tasks.splice(index, 1);
            displayTasks();
        };

        li.appendChild(span);
        li.appendChild(button);
        list.appendChild(li);
    });

    document.getElementById("count").textContent =
        "Total Tasks: " + tasks.length;
}
