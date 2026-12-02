
// ==========================================
// 1. GET HTML ELEMENTS
// ==========================================

const addSubjectBtn = document.getElementById("addSubjectBtn");
const subjectModal = document.getElementById("subjectModal");
const closeModalBtn = document.getElementById("closeModalBtn");
const cancelModalBtn = document.getElementById("cancelModalBtn");

const subjectForm = document.getElementById("subjectForm");
const subjectName = document.getElementById("subjectName");
const subjectDescription = document.getElementById("subjectDescription");
const subjectColor = document.getElementById("subjectColor");
const subjectsGrid = document.getElementById("subjectsGrid");
const saveSubjectBtn = document.getElementById("saveSubjectBtn");

// ==========================================
// TOPICS POPUP ELEMENTS
// ==========================================

const topicsModal = document.getElementById("topicsModal");
const closeTopicsModalBtn = document.getElementById("closeTopicsModalBtn");

const topicsModalTitle = document.getElementById("topicsModalTitle");

const topicForm = document.getElementById("topicForm");
const topicName = document.getElementById("topicName");

const topicsList = document.getElementById("topicsList");

// ==========================================
// 2. SUBJECT STORAGE
// ==========================================

const STORAGE_KEY = "studyverse_subjects";

let subjects = JSON.parse(
    localStorage.getItem(STORAGE_KEY) || "[]"
);

// Give existing subjects an empty topics list
subjects.forEach(function(subject) {

    if (!Array.isArray(subject.topics)) {
        subject.topics = [];
    }

});

// Track which subject is being edited
let editingIndex = null;
// Track which subject's topics are being managed
let selectedSubjectIndex = null;

// Save subjects in localStorage
function saveSubjects() {

    localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify(subjects)
    );

}

// Save updated subject structure
saveSubjects();


// ==========================================
// 3. DISPLAY SUBJECT CARD
// ==========================================

function displaySubject(subject, index) {

    const subjectCard = document.createElement("div");
    subjectCard.classList.add("subject-card");

    // Color indicator
    const colorIndicator = document.createElement("div");
    colorIndicator.classList.add("subject-color-indicator");
    colorIndicator.style.backgroundColor = subject.color;

    // Subject title
    const title = document.createElement("h3");
    title.textContent = subject.name;

    // Subject description
    const details = document.createElement("p");
    details.textContent =
        subject.description || "No description added yet.";


    // ======================================
    // TOPIC PROGRESS
    // ======================================

    const topics = Array.isArray(subject.topics)
        ? subject.topics
        : [];

    const totalTopics = topics.length;

    const completedTopics = topics.filter(function(topic) {
        return topic.completed === true;
    }).length;

    const progressPercentage = totalTopics > 0
        ? Math.round((completedTopics / totalTopics) * 100)
        : 0;

    // Progress container
    const topicProgress = document.createElement("div");
    topicProgress.classList.add("topic-progress");

    // Progress text
    const progressText = document.createElement("p");

    progressText.textContent =
        "Topics: " + completedTopics + " / " +
        totalTopics + " (" + progressPercentage + "%)";

    // Progress bar background
    const progressBar = document.createElement("div");
    progressBar.classList.add("progress-bar");

    // Progress bar fill
    const progressFill = document.createElement("div");
    progressFill.classList.add("progress-fill");

    progressFill.style.width = progressPercentage + "%";

    progressBar.appendChild(progressFill);

    topicProgress.appendChild(progressText);
    topicProgress.appendChild(progressBar);



    // ======================================
    // MANAGE TOPICS BUTTON
    // ======================================

    const manageTopicsBtn = document.createElement("button");

    manageTopicsBtn.type = "button";
    manageTopicsBtn.textContent = "📚 Manage Topics";
    manageTopicsBtn.classList.add("manage-topics-btn");

    
manageTopicsBtn.addEventListener("click", function() {

    // Remember the selected subject
    selectedSubjectIndex = index;

    // Display selected subject name
    topicsModalTitle.textContent =
        "Manage Topics - " + subject.name;

    // Clear previous input
    topicForm.reset();

    // Display existing topics
    displayTopics();

    // Open topics popup
    topicsModal.classList.add("active");

});



    // ======================================
    // EDIT BUTTON
    // ======================================

    const editBtn = document.createElement("button");

    editBtn.type = "button";
    editBtn.innerHTML = "✏️ Edit";
    editBtn.classList.add("edit-subject-btn");

    // Edit selected subject
    editBtn.addEventListener("click", function() {

        editingIndex = index;

        subjectName.value = subject.name;
        subjectDescription.value = subject.description || "";
        subjectColor.value = subject.color;

        saveSubjectBtn.textContent = "Save Changes";

        subjectModal.classList.add("active");

    });


    // ======================================
    // DELETE BUTTON
    // ======================================

    const deleteBtn = document.createElement("button");

    deleteBtn.type = "button";
    deleteBtn.innerHTML = "🗑️ Delete";
    deleteBtn.classList.add("delete-subject-btn");

    // Delete selected subject
    deleteBtn.addEventListener("click", function() {

        subjects.splice(index, 1);

        saveSubjects();

        loadSubjects();

    });


    // ======================================
    // ADD ELEMENTS TO SUBJECT CARD
    // ======================================

    subjectCard.style.borderTop =
        "4px solid " + subject.color;

    subjectCard.appendChild(colorIndicator);
    subjectCard.appendChild(title);
    subjectCard.appendChild(details);
    subjectCard.appendChild(topicProgress);
    subjectCard.appendChild(manageTopicsBtn);
    subjectCard.appendChild(editBtn);
    subjectCard.appendChild(deleteBtn);

    // Display card
    subjectsGrid.appendChild(subjectCard);

}


 // ==========================================
 // DISPLAY TOPICS
 // ==========================================


function displayTopics() {

    // Clear the previous topics
    topicsList.innerHTML = "";

    // Get topics of the selected subject
    const currentSubject = subjects[selectedSubjectIndex];

    const topics = currentSubject.topics;

    // Check whether topics exist
    if (topics.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent = "No topics added yet. Start adding topics!";

        topicsList.appendChild(emptyMessage);

        return;
    }

    // Display every topic
    topics.forEach(function(topic, index) {

        const topicItem = document.createElement("div");
        topicItem.classList.add("topic-item");

        // Topic checkbox
        const checkbox = document.createElement("input");

        checkbox.type = "checkbox";
        checkbox.classList.add("topic-checkbox");
        checkbox.checked = topic.completed;

        // Update topic completion status
        checkbox.addEventListener("change", function() {

            topic.completed = checkbox.checked;

            saveSubjects();

            displayTopics();

            loadSubjects();

        });

        // Topic name
        const name = document.createElement("span");

        name.textContent = topic.name;
        name.classList.add("topic-name");

        // Completed styling
        if (topic.completed) {
            topicItem.classList.add("completed");
        }

        // EDIT TOPIC BUTTON
        const editTopicBtn = document.createElement("button");

        editTopicBtn.type = "button";
        editTopicBtn.textContent = "✏️";
        editTopicBtn.classList.add("edit-topic-btn");

        editTopicBtn.addEventListener("click", function() {

            const updatedName = prompt("Edit topic name:", topic.name);

            if (updatedName === null) {
                return;
            }

            if (updatedName.trim() === "") {
                alert("Topic name cannot be empty!");
                return;
            }

            topic.name = updatedName.trim();

            saveSubjects();

            displayTopics();

            loadSubjects();

        });

        // DELETE TOPIC BUTTON
        const deleteTopicBtn = document.createElement("button");

        deleteTopicBtn.type = "button";
        deleteTopicBtn.textContent = "🗑️";
        deleteTopicBtn.classList.add("delete-topic-btn");

        deleteTopicBtn.addEventListener("click", function() {

            const confirmDelete = confirm(
                "Are you sure you want to delete this topic?"
            );

            if (confirmDelete) {

                currentSubject.topics.splice(index, 1);

                saveSubjects();

                displayTopics();

                loadSubjects();

            }

        });

        // Add elements to topic item
        topicItem.appendChild(checkbox);
        topicItem.appendChild(name);
        topicItem.appendChild(editTopicBtn);
        topicItem.appendChild(deleteTopicBtn);

        topicsList.appendChild(topicItem);

    });

}



// ==========================================
// 4. LOAD SAVED SUBJECTS
// ==========================================

function loadSubjects() {

    subjectsGrid.innerHTML = "";

    subjects.forEach(function(subject, index) {

        displaySubject(subject, index);

    });

}


// ==========================================
// 5. OPEN AND CLOSE POPUP
// ==========================================

// Open popup for adding a new subject
addSubjectBtn.addEventListener("click", function() {

    editingIndex = null;

    subjectForm.reset();

    saveSubjectBtn.textContent = "Save Subject";

    subjectModal.classList.add("active");

});


// Close popup function
function closeSubjectModal() {

    subjectModal.classList.remove("active");

    subjectForm.reset();

    editingIndex = null;

    saveSubjectBtn.textContent = "Save Subject";

}


// Close button
closeModalBtn.addEventListener("click", closeSubjectModal);

// Cancel button
cancelModalBtn.addEventListener("click", closeSubjectModal);


// Close Manage Topics popup
closeTopicsModalBtn.addEventListener("click", function() {

    topicsModal.classList.remove("active");

    topicForm.reset();

    selectedSubjectIndex = null;

});


// ==========================================
// 6. ADD OR UPDATE SUBJECT
// ==========================================

subjectForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get form values
    const name = subjectName.value.trim();
    const description = subjectDescription.value.trim();
    const color = subjectColor.value;

    // Preserve topics when editing
    const existingTopics = editingIndex !== null
        ? subjects[editingIndex].topics
        : [];

    // Create subject object
    const newSubject = {

        name: name,
        description: description,
        color: color,
        topics: existingTopics

    };


    // Check whether we are editing or adding
    if (editingIndex !== null) {

        // Update existing subject
        subjects[editingIndex] = newSubject;

    } else {

        // Add new subject
        subjects.push(newSubject);

    }


    // Save subjects
    saveSubjects();

    // Refresh subject cards
    loadSubjects();

    // Close popup and reset editing mode
    closeSubjectModal();

});


 // ==========================================
 // ADD NEW TOPIC
 // ==========================================

topicForm.addEventListener("submit", function(event) {

    // Prevent page refresh
    event.preventDefault();

    // Get topic name
    const name = topicName.value.trim();

    // Prevent empty topics
    if (name === "") {
        return;
    }

    // Create topic object
    const newTopic = {
        name: name,
        completed: false
    };

    // Add topic to selected subject
    subjects[selectedSubjectIndex].topics.push(newTopic);

    // Save subjects and topics
    saveSubjects();

    // Clear input
    topicForm.reset();

    // Refresh topics list
    displayTopics();

    // Refresh subject cards and progress
    loadSubjects();

});


// ==========================================
// 7. LOAD SUBJECTS WHEN PAGE OPENS
// ==========================================

loadSubjects();
