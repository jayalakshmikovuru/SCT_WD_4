const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {

    const taskText = taskInput.value.trim();
    const dateTime = taskDate.value;

    if(taskText === ""){
        alert("Please enter a task!");
        return;
    }

    const li = document.createElement("li");
    li.classList.add("task");

    li.innerHTML = `
        <div class="task-info">
            <h3>${taskText}</h3>
            <p>${dateTime || "No date selected"}</p>
        </div>

        <div class="actions">
            <button class="complete-btn">
                ✓
            </button>

            <button class="edit-btn">
                ✎
            </button>

            <button class="delete-btn">
                🗑
            </button>
        </div>
    `;

    const completeBtn = li.querySelector(".complete-btn");
    const editBtn = li.querySelector(".edit-btn");
    const deleteBtn = li.querySelector(".delete-btn");

    completeBtn.addEventListener("click", () => {
        li.classList.toggle("completed");
    });

    editBtn.addEventListener("click", () => {

        let currentTask =
            li.querySelector("h3").textContent;

        let newTask =
            prompt("Edit Task:", currentTask);

        if(newTask !== null && newTask.trim() !== ""){
            li.querySelector("h3").textContent =
                newTask;
        }
    });

    deleteBtn.addEventListener("click", () => {
        li.remove();
    });

    taskList.appendChild(li);

    taskInput.value = "";
    taskDate.value = "";
}