
/* ==========================================
   STUDYVERSE - TASK MANAGEMENT
========================================== */


// ==========================================
// 1. TASK STORAGE
// ==========================================

const TASK_STORAGE_KEY = "studyverse_tasks";

let tasks = JSON.parse(
    localStorage.getItem(TASK_STORAGE_KEY) || "[]"
);

// Track which task is being edited
let editingTaskId = null;


// ==========================================
// TASK FILTER VARIABLES
// ==========================================

let selectedStatus = "all";

let selectedPriority = "all";

let searchText = "";



// Save tasks
function saveTasks() {

    localStorage.setItem(
        TASK_STORAGE_KEY,
        JSON.stringify(tasks)
    );

}


// ==========================================
// 2. GET HTML ELEMENTS
// ==========================================

const addTaskBtn = document.getElementById("addTaskBtn");

const taskModal = document.getElementById("taskModal");

const closeTaskModalBtn = document.getElementById("closeTaskModalBtn");

const cancelTaskBtn = document.getElementById("cancelTaskBtn");

const taskForm = document.getElementById("taskForm");

const taskName = document.getElementById("taskName");

const taskSubject = document.getElementById("taskSubject");

const taskDueDate = document.getElementById("taskDueDate");

const taskPriority = document.getElementById("taskPriority");

const tasksContainer = document.getElementById("tasksContainer");


// Search and Filter Elements
const taskSearchInput = document.getElementById("taskSearchInput");

const taskStatusFilter = document.getElementById("taskStatusFilter");

const taskPriorityFilter = document.getElementById("taskPriorityFilter");

// Popup heading and save button
const taskModalTitle = document.querySelector(
    "#taskModal .modal-header h2"
);

const saveTaskBtn = document.getElementById("saveTaskBtn");


// ==========================================
// 3. RESET TASK FORM
// ==========================================

function resetTaskForm() {

    editingTaskId = null;

    taskForm.reset();

    taskModalTitle.textContent = "Add New Task";

    saveTaskBtn.textContent = "Save Task";

}


// ==========================================
// 4. OPEN ADD TASK POPUP
// ==========================================

addTaskBtn.addEventListener("click", function() {

    resetTaskForm();

    loadSubjectsIntoDropdown();

    taskModal.classList.add("active");

});


// ==========================================
// 5. CLOSE TASK POPUP
// ==========================================

closeTaskModalBtn.addEventListener("click", function() {

    taskModal.classList.remove("active");

    resetTaskForm();

});


// ==========================================
// 6. CANCEL TASK
// ==========================================

cancelTaskBtn.addEventListener("click", function() {

    taskModal.classList.remove("active");

    resetTaskForm();

});


// ==========================================
// 7. LOAD SAVED SUBJECTS
// ==========================================

function loadSubjectsIntoDropdown() {

    const savedSubjects = JSON.parse(
        localStorage.getItem("studyverse_subjects") || "[]"
    );

    taskSubject.innerHTML = '<option value="">Choose a subject</option>';

    savedSubjects.forEach(function(subject, index) {

        const option = document.createElement("option");

        option.value = index;

        option.textContent = subject.name;

        taskSubject.appendChild(option);

    });

}

// Load subjects when page opens
loadSubjectsIntoDropdown();


// ==========================================
// 8. ADD OR UPDATE TASK
// ==========================================

taskForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const taskDetails = {

        name: taskName.value.trim(),

        subject: taskSubject.options[
            taskSubject.selectedIndex
        ].textContent,

        dueDate: taskDueDate.value,

        priority: taskPriority.value

    };


    // Check whether we are editing a task
    if (editingTaskId !== null) {

        const taskToEdit = tasks.find(function(task) {

            return task.id === editingTaskId;

        });

        if (taskToEdit) {

            // Update existing task
            taskToEdit.name = taskDetails.name;

            taskToEdit.subject = taskDetails.subject;

            taskToEdit.dueDate = taskDetails.dueDate;

            taskToEdit.priority = taskDetails.priority;

        }

        alert("Task updated successfully!");

    }

    else {

        // Create a new task
        const newTask = {

            id: Date.now(),

            ...taskDetails,

            completed: false

        };

        tasks.push(newTask);

        alert("Task added successfully!");

    }


    // Save changes
    saveTasks();

    // Refresh task cards
    displayTasks();

    // Close popup
    taskModal.classList.remove("active");

    // Reset form
    resetTaskForm();

});


// ==========================================
// 9. EDIT TASK
// ==========================================

function editTask(taskId) {

    const taskToEdit = tasks.find(function(task) {

        return task.id === taskId;

    });

    if (!taskToEdit) {
        return;
    }

    // Remember which task is being edited
    editingTaskId = taskId;

    // Load subjects into dropdown
    loadSubjectsIntoDropdown();

    // Fill existing task information
    taskName.value = taskToEdit.name;

    // Select the existing subject
    const subjectOptions = Array.from(taskSubject.options);

    const matchingSubject = subjectOptions.findIndex(
        function(option) {

            return option.textContent === taskToEdit.subject;

        }
    );

    taskSubject.selectedIndex = matchingSubject;

    taskDueDate.value = taskToEdit.dueDate;

    taskPriority.value = taskToEdit.priority;


    // Change popup heading and button
    taskModalTitle.textContent = "Edit Task";

    saveTaskBtn.textContent = "Update Task";


    // Open popup
    taskModal.classList.add("active");

}


// ==========================================
// 10. DELETE TASK
// ==========================================

function deleteTask(taskId) {

    const confirmDelete = confirm(
        "Are you sure you want to delete this task?"
    );

    if (!confirmDelete) {
        return;
    }

    // Remove selected task
    tasks = tasks.filter(function(task) {

        return task.id !== taskId;

    });

    // Save updated tasks
    saveTasks();

    // Refresh task cards
    displayTasks();

    alert("Task deleted successfully!");

}


 // ==========================================
 // 11. FILTER TASKS
 // ==========================================

function getFilteredTasks() {

    return tasks.filter(function(task) {

        // Check task status
        const matchesStatus =
            selectedStatus === "all" ||
            (selectedStatus === "pending" && !task.completed) ||
            (selectedStatus === "completed" && task.completed);


        // Check task priority
        const matchesPriority =
            selectedPriority === "all" ||
            task.priority.toLowerCase() === selectedPriority;


        // Check search text
        const matchesSearch =
            task.name.toLowerCase().includes(searchText) ||
            task.subject.toLowerCase().includes(searchText);


        // Task must match all three conditions
        return matchesStatus && matchesPriority && matchesSearch;

    });

}


// ==========================================
// FILTER CONTROL EVENTS
// ==========================================

taskSearchInput.addEventListener("input", function() {

    searchText = taskSearchInput.value.toLowerCase().trim();

    displayTasks();

});

taskStatusFilter.addEventListener("change", function() {

    selectedStatus = taskStatusFilter.value;

    displayTasks();

});

taskPriorityFilter.addEventListener("change", function() {

    selectedPriority = taskPriorityFilter.value;

    displayTasks();

});



// ==========================================
// 11. DISPLAY SAVED TASKS
// ==========================================

function displayTasks() {

    tasksContainer.innerHTML = "";

    // Check whether tasks exist
    if (tasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No tasks yet. Add your first task!";

        emptyMessage.classList.add("empty-tasks-message");

        tasksContainer.appendChild(emptyMessage);

        return;

    }


    // Display each task
    
const filteredTasks = getFilteredTasks();

// Show message when filters return no results
if (filteredTasks.length === 0) {

    const emptyMessage = document.createElement("p");

    emptyMessage.textContent = "No matching tasks found. Try changing your filters.";

    emptyMessage.classList.add("empty-tasks-message");

    tasksContainer.appendChild(emptyMessage);

    return;

}

filteredTasks.forEach(function(task) {


        // Main Task Card
        const taskCard = document.createElement("div");

        taskCard.classList.add("task-card");

        if (task.completed) {

            taskCard.classList.add("task-completed");

        }


        // TOP SECTION
        const taskTop = document.createElement("div");

        taskTop.classList.add("task-top");


        // Completion Button
        const checkbox = document.createElement("button");

        checkbox.type = "button";

        checkbox.classList.add("task-complete-btn");

        checkbox.textContent = task.completed ? "✓" : "";

        checkbox.setAttribute(
            "aria-label",
            task.completed ? "Mark task as pending" : "Mark task as completed"
        );


        // Task Title
        const name = document.createElement("h3");

        name.textContent = task.name;

        name.classList.add("task-title");


        // Priority Badge
        const priority = document.createElement("span");

        priority.textContent = task.priority;

        priority.classList.add("priority-badge");

        priority.classList.add(
            "priority-" + task.priority.toLowerCase()
        );


        // Title Container
        const titleArea = document.createElement("div");

        titleArea.classList.add("task-title-area");

        titleArea.appendChild(checkbox);

        titleArea.appendChild(name);


        taskTop.appendChild(titleArea);

        taskTop.appendChild(priority);


        // MIDDLE SECTION
        const taskDetails = document.createElement("div");

        taskDetails.classList.add("task-details");


        // Subject
        const subject = document.createElement("div");

        subject.classList.add("task-subject");

        const subjectIcon = document.createElement("span");

        subjectIcon.textContent = "📚";

        const subjectText = document.createElement("span");

        subjectText.textContent = task.subject;

        subject.appendChild(subjectIcon);

        subject.appendChild(subjectText);


        // Due Date
        const dueDate = document.createElement("div");

        dueDate.classList.add("task-due-date");

        const dateIcon = document.createElement("span");

        dateIcon.textContent = "📅";

        const dateText = document.createElement("span");

        const formattedDate = task.dueDate
            ? new Date(
                task.dueDate + "T00:00:00"
            ).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short",
                year: "numeric"
            })
            : "No due date";

        dateText.textContent = formattedDate;

        dueDate.appendChild(dateIcon);

        dueDate.appendChild(dateText);


        taskDetails.appendChild(subject);

        taskDetails.appendChild(dueDate);


        // BOTTOM SECTION
        const taskBottom = document.createElement("div");

        taskBottom.classList.add("task-bottom");


        // Task Status
        const status = document.createElement("span");

        status.classList.add("task-status");

        status.textContent = task.completed ? "Completed" : "Pending";


        // Action Buttons Container
        const taskActions = document.createElement("div");

        taskActions.classList.add("task-actions");


        // EDIT BUTTON
        const editBtn = document.createElement("button");

        editBtn.type = "button";

        editBtn.textContent = "✏️ Edit";

        editBtn.classList.add("task-edit-btn");


        editBtn.addEventListener("click", function() {

            editTask(task.id);

        });


        // DELETE BUTTON
        const deleteBtn = document.createElement("button");

        deleteBtn.type = "button";

        deleteBtn.textContent = "🗑 Delete";

        deleteBtn.classList.add("task-delete-btn");


        deleteBtn.addEventListener("click", function() {

            deleteTask(task.id);

        });


        // Add buttons to action container
        taskActions.appendChild(editBtn);

        taskActions.appendChild(deleteBtn);


        // Assemble bottom section
        taskBottom.appendChild(status);

        taskBottom.appendChild(taskActions);


        // Assemble Task Card
        taskCard.appendChild(taskTop);

        taskCard.appendChild(taskDetails);

        taskCard.appendChild(taskBottom);


        // Completion Functionality
        checkbox.addEventListener("click", function() {

            task.completed = !task.completed;

            saveTasks();

            displayTasks();

        });


        // Add card to page
        tasksContainer.appendChild(taskCard);

    });

}


// ==========================================
// 12. DISPLAY TASKS WHEN PAGE LOADS
// ==========================================

displayTasks();
