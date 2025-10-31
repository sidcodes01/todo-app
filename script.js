const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Button par click hone par
addBtn.addEventListener("click", addTask);

// Enter key se bhi task add ho
taskInput.addEventListener("keypress", function (event) {
  if (event.key === "Enter") {
    addTask();
  }
});

// Function to add task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  // New li element create karo
  const li = document.createElement("li");
  li.textContent = taskText;

  // Delete button
  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "Delete";

  // Delete event
  deleteBtn.addEventListener("click", function () {
    taskList.removeChild(li);
  });

  // Button ko li mein daal do
  li.appendChild(deleteBtn);

  // li ko task list mein add karo
  taskList.appendChild(li);

  // Input box clear karo
  taskInput.value = "";
}
