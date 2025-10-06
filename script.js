// Get elements from DOM
const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

// Add Task Function
addBtn.addEventListener("click", function () {
    const taskText = taskInput.value.trim();


    //if input empty -> alert
    if (taskText === "") {
        alert("Please enter a task!");
        return;
    }

    //create list item
    const li = document.createElement("li");
    li.textContent = taskText;

    //create delete button
    const deleteBtn = document.createElement("button");
    deleteBtn.textContent = "Delete";
    deleteBtn.classList.add("deleteBtn");

    //delete task when button clicked
    deleteBtn.addEventListener("click", function() {
       li.remove();
    });
   
    //append delete button to li
    li.appendChild(deleteBtn);
    
    //add li to task list
    taskList.appendChild(li);

    //clear input box after adding
    taskInput.value = "";
 });