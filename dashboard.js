
// ==========================================
// STUDYVERSE DASHBOARD
// TASK ANALYTICS + STUDY TIMER + WEEKLY CHART
// ==========================================


// ==========================================
// 1. TASK ANALYTICS
// ==========================================

// Get saved tasks from Tasks page
const TASK_STORAGE_KEY = "studyverse_tasks";


// Get dashboard HTML elements
const totalTaskCount = document.getElementById("totalTaskCount");

const completedTaskCount = document.getElementById("completedTaskCount");

const pendingTaskCount = document.getElementById("pendingTaskCount");

const highPriorityTaskCount = document.getElementById("highPriorityTaskCount");

const overallProgress = document.getElementById("overallProgress");

const taskProgressBar = document.getElementById("taskProgressBar");

const taskProgressText = document.getElementById("taskProgressText");

const dashboardTasksList = document.getElementById("dashboardTasksList");


// Read tasks from localStorage
function getSavedTasks() {

    return JSON.parse(
        localStorage.getItem(TASK_STORAGE_KEY) || "[]"
    );

}


// ==========================================
// 2. UPDATE DASHBOARD STATISTICS
// ==========================================

function updateTaskAnalytics() {

    const tasks = getSavedTasks();

    // Calculate total tasks
    const total = tasks.length;


    // Calculate completed tasks
    const completed = tasks.filter(function(task) {

        return task.completed;

    }).length;


    // Calculate pending tasks
    const pending = total - completed;


    // Calculate high-priority tasks
    const highPriority = tasks.filter(function(task) {

        return task.priority.toLowerCase() === "high";

    }).length;


    // Calculate completion percentage
    const percentage = total === 0
        ? 0
        : Math.round((completed / total) * 100);


    // Update statistics cards
    totalTaskCount.textContent = total;

    completedTaskCount.textContent = completed;

    pendingTaskCount.textContent = pending;

    highPriorityTaskCount.textContent = highPriority;


    // Update overall progress
    overallProgress.innerHTML =
        percentage + '<span class="stat-unit">%</span>';


    // Update progress bar
    taskProgressBar.style.width = percentage + "%";


    // Update progress description
    taskProgressText.textContent =
        completed + " of " + total + " tasks completed";

}


// ==========================================
// 3. DISPLAY ACTUAL UPCOMING TASKS
// ==========================================

function displayDashboardTasks() {

    const tasks = getSavedTasks();

    // Clear previous tasks
    dashboardTasksList.innerHTML = "";


    // Keep only pending tasks
    const pendingTasks = tasks.filter(function(task) {

        return !task.completed;

    });


    // Sort tasks by due date
    pendingTasks.sort(function(a, b) {

        if (!a.dueDate) return 1;

        if (!b.dueDate) return -1;

        return new Date(a.dueDate) - new Date(b.dueDate);

    });


    // Show empty message if there are no pending tasks
    if (pendingTasks.length === 0) {

        const emptyMessage = document.createElement("p");

        emptyMessage.textContent =
            tasks.length === 0
                ? "No tasks yet. Add your first task!"
                : "Amazing! You have completed all your tasks!";

        dashboardTasksList.appendChild(emptyMessage);

        return;

    }


    // Display up to five upcoming tasks
    pendingTasks.slice(0, 5).forEach(function(task) {

        // Main task item
        const taskItem = document.createElement("div");

        taskItem.classList.add("task-item");


        // Task details
        const taskDetails = document.createElement("div");

        taskDetails.classList.add("task-details");


        // Task title
        const title = document.createElement("h3");

        title.textContent = task.name;


        // Subject
        const subject = document.createElement("p");

        subject.textContent = task.subject;


        taskDetails.appendChild(title);

        taskDetails.appendChild(subject);


        // Priority badge
        const priority = document.createElement("span");

        priority.classList.add("priority");

        priority.classList.add(
            task.priority.toLowerCase()
        );

        priority.textContent = task.priority;


        // Due date
        const date = document.createElement("span");

        date.classList.add("task-date");

        if (task.dueDate) {

            date.textContent = new Date(
                task.dueDate + "T00:00:00"
            ).toLocaleDateString("en-IN", {
                day: "numeric",
                month: "short"
            });

        } else {

            date.textContent = "No due date";

        }


        // Assemble task item
        taskItem.appendChild(taskDetails);

        taskItem.appendChild(priority);

        taskItem.appendChild(date);


        // Add to dashboard
        dashboardTasksList.appendChild(taskItem);

    });

}


// ==========================================
// 4. LOAD DASHBOARD TASK DATA
// ==========================================

function loadDashboardTasks() {

    updateTaskAnalytics();

    displayDashboardTasks();

}


// Run when dashboard opens
loadDashboardTasks();


// Refresh analytics when localStorage changes
window.addEventListener("storage", function(event) {

    if (event.key === TASK_STORAGE_KEY) {

        loadDashboardTasks();

    }

});



// ==========================================
// 5. STUDY TIMER
// ==========================================

const startStudyBtn = document.getElementById("startStudyBtn");

const stopStudyBtn = document.getElementById("stopStudyBtn");

const studyTimerStatus = document.getElementById("studyTimerStatus");

const studySubjectSelect = document.getElementById("studySubjectSelect");


let studyStartTime = null;

let studyTimerInterval = null;

let activeStudySubject = null;


let totalStudySeconds = Number(
    localStorage.getItem("studyverse_total_seconds") || 0
);


// Display total study hours
function updateStudyHours() {

    const hours = (totalStudySeconds / 3600).toFixed(2);

    document.getElementById("studyHours").innerHTML =
        hours + '<span class="stat-unit">hrs</span>';

}


updateStudyHours();


// Start study session
startStudyBtn.addEventListener("click", function() {

    // Get selected subject
    const selectedSubject = studySubjectSelect.value;

    // Check whether a subject was selected
    if (!selectedSubject) {

        alert("Please select a subject before starting!");

        return;

    }

    // Save active subject
    activeStudySubject = selectedSubject;

    // Record starting time
    studyStartTime = Date.now();

    // Update buttons
    startStudyBtn.disabled = true;

    stopStudyBtn.disabled = false;

    studySubjectSelect.disabled = true;

    studyTimerStatus.textContent =
        "Studying " + activeStudySubject + "...";


    // Update timer every second
    studyTimerInterval = setInterval(function() {

        const elapsedSeconds = Math.floor(
            (Date.now() - studyStartTime) / 1000
        );

        const hours = Math.floor(elapsedSeconds / 3600);

        const minutes = Math.floor(
            (elapsedSeconds % 3600) / 60
        );

        const seconds = elapsedSeconds % 60;


        studyTimerStatus.textContent =
            "Studying " + activeStudySubject + ": " +
            String(hours).padStart(2, "0") + ":" +
            String(minutes).padStart(2, "0") + ":" +
            String(seconds).padStart(2, "0");

    }, 1000);

});


// Stop study session
stopStudyBtn.addEventListener("click", function() {

    if (studyStartTime === null) {
        return;
    }

    clearInterval(studyTimerInterval);


    // Calculate session duration
    const sessionSeconds = Math.floor(
        (Date.now() - studyStartTime) / 1000
    );


    // Save subject-wise study time
    saveSubjectStudyTime(activeStudySubject, sessionSeconds);
    displaySubjectStudyTime();


    // Add session to total study time
    totalStudySeconds += sessionSeconds;


    // Save daily study time
    saveDailyStudyTime(sessionSeconds);
    displayDailyStudyInsights();

    // Refresh weekly statistics
updateWeeklyChart();

updateWeeklyInsights();


    // Save total study time
    localStorage.setItem(
        "studyverse_total_seconds",
        totalStudySeconds
    );


    // Update total study hours
    updateStudyHours();


    // Reset timer
    studyStartTime = null;

    activeStudySubject = null;


    // Reset buttons
    startStudyBtn.disabled = false;

    stopStudyBtn.disabled = true;

    studySubjectSelect.disabled = false;


    studyTimerStatus.textContent =
        "Session completed! Great work!";

});


// ==========================================
// SAVE SUBJECT-WISE STUDY TIME
// ==========================================

function saveSubjectStudyTime(subjectName, sessionSeconds) {

    const subjectData = JSON.parse(
        localStorage.getItem("studyverse_subject_study_seconds") || "{}"
    );

    subjectData[subjectName] =
        (subjectData[subjectName] || 0) + sessionSeconds;

    localStorage.setItem(
        "studyverse_subject_study_seconds",
        JSON.stringify(subjectData)
    );

}


// ==========================================
// DISPLAY SUBJECT-WISE STUDY TIME
// ==========================================

function displaySubjectStudyTime() {

    // Get saved subjects
    const subjects = getSavedSubjects();

    // Get subject-wise study time
    const subjectData = JSON.parse(
        localStorage.getItem("studyverse_subject_study_seconds") || "{}"
    );

    // Get HTML container
    const studyTimeGrid = document.getElementById(
        "subjectStudyTimeGrid"
    );

    // Clear previous cards
    studyTimeGrid.innerHTML = "";

    // Calculate total study time
    const totalSeconds = Object.values(subjectData).reduce(
        function(total, seconds) {
            return total + seconds;
        },
        0
    );

    // Display message if there are no subjects
    if (subjects.length === 0) {

        studyTimeGrid.textContent =
            "No subjects available yet. Add your first subject!";

        return;

    }

    // Create a card for every subject
    subjects.forEach(function(subject) {

        const seconds = subjectData[subject.name] || 0;

        const hours = seconds / 3600;

        const percentage = totalSeconds === 0
            ? 0
            : Math.round((seconds / totalSeconds) * 100);


        // Create subject card
        const card = document.createElement("div");

        card.classList.add("subject-study-time-card");


        // Subject name
        const name = document.createElement("h3");

        name.textContent = subject.name;


        // Study hours
        const time = document.createElement("p");

        time.textContent = hours.toFixed(2) + " hours studied";


        // Percentage
        const percentageText = document.createElement("span");

        percentageText.textContent = percentage + "% of total study time";


        // Progress bar background
        const progressTrack = document.createElement("div");

        progressTrack.classList.add("subject-study-progress-track");


        // Progress bar fill
        const progressFill = document.createElement("div");

        progressFill.classList.add("subject-study-progress-fill");

        progressFill.style.width = percentage + "%";

        progressFill.style.backgroundColor =
            subject.color || "#20B9A0";


        // Assemble card
        progressTrack.appendChild(progressFill);

        card.appendChild(name);

        card.appendChild(time);

        card.appendChild(progressTrack);

        card.appendChild(percentageText);


        // Add card to dashboard
        studyTimeGrid.appendChild(card);

    });

}






// ==========================================
// 6. SAVE DAILY STUDY TIME
// ==========================================

function saveDailyStudyTime(sessionSeconds) {

    const today = new Date();

    const dateKey =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");


    // Save weekly study time
    const weeklyData = JSON.parse(
        localStorage.getItem("studyverse_weekly_data") || "{}"
    );

    weeklyData[dateKey] =
        (weeklyData[dateKey] || 0) + sessionSeconds;

    localStorage.setItem(
        "studyverse_weekly_data",
        JSON.stringify(weeklyData)
    );


    // Save daily session insights
    const dailyData = JSON.parse(
        localStorage.getItem("studyverse_daily_insights") || "{}"
    );

    if (!dailyData[dateKey]) {

        dailyData[dateKey] = {
            totalSeconds: 0,
            sessions: 0,
            longestSession: 0
        };

    }

    dailyData[dateKey].totalSeconds += sessionSeconds;

    dailyData[dateKey].sessions += 1;

    dailyData[dateKey].longestSession = Math.max(
        dailyData[dateKey].longestSession,
        sessionSeconds
    );

    localStorage.setItem(
        "studyverse_daily_insights",
        JSON.stringify(dailyData)
    );

}


// ==========================================
// 10. DISPLAY DAILY STUDY INSIGHTS
// ==========================================

function displayDailyStudyInsights() {

    const today = new Date();

    const dateKey =
        today.getFullYear() + "-" +
        String(today.getMonth() + 1).padStart(2, "0") + "-" +
        String(today.getDate()).padStart(2, "0");


    const dailyData = JSON.parse(
        localStorage.getItem("studyverse_daily_insights") || "{}"
    );

    const todayData = dailyData[dateKey] || {
        totalSeconds: 0,
        sessions: 0,
        longestSession: 0
    };


    // Today's study hours
    const hours = todayData.totalSeconds / 3600;

    document.getElementById("todayStudyTime").textContent =
        hours.toFixed(2) + " hrs";


    // Completed sessions
    document.getElementById("todaySessionCount").textContent =
        todayData.sessions;


    // Longest session
    const longestMinutes = Math.floor(
        todayData.longestSession / 60
    );

    document.getElementById("longestStudySession").textContent =
        longestMinutes + " min";


    // Daily goal: 4 hours
    const dailyGoal = 4;

    const percentage = Math.min(
        Math.round((hours / dailyGoal) * 100),
        100
    );

    document.getElementById("dailyGoalProgress").textContent =
        percentage + "%";

    document.getElementById("dailyGoalBar").style.width =
        percentage + "%";

}


// ==========================================
// 7. UPDATE WEEKLY STUDY ACTIVITY CHART
// ==========================================

function updateWeeklyChart() {

    const weeklyData = JSON.parse(
        localStorage.getItem("studyverse_weekly_data") || "{}"
    );


    const today = new Date();


    // Find Monday of the current week
    const monday = new Date(today);

    const day = monday.getDay();

    const difference = day === 0 ? -6 : 1 - day;

    monday.setDate(monday.getDate() + difference);


    const days = [
        "mon", "tue", "wed", "thu", "fri", "sat", "sun"
    ];


    days.forEach(function(dayName, index) {

        const currentDate = new Date(monday);

        currentDate.setDate(monday.getDate() + index);


        const dateKey =
            currentDate.getFullYear() + "-" +
            String(currentDate.getMonth() + 1).padStart(2, "0") + "-" +
            String(currentDate.getDate()).padStart(2, "0");


        const studySeconds = weeklyData[dateKey] || 0;

        const studyHours = studySeconds / 3600;


        const percentage = Math.min(
            (studyHours / 8) * 100,
            100
        );


        const bar = document.getElementById(
            "bar-" + dayName
        );


        bar.style.height = percentage + "%";

        bar.title = studyHours.toFixed(2) + " hours";

    });

}


// ==========================================
// 9. WEEKLY STUDY INSIGHTS
// ==========================================

function updateWeeklyInsights() {

    // Get saved weekly study data
    const weeklyData = JSON.parse(
        localStorage.getItem("studyverse_weekly_data") || "{}"
    );

    const today = new Date();

    // Find Monday of the current week
    const monday = new Date(today);

    const day = monday.getDay();

    const difference = day === 0 ? -6 : 1 - day;

    monday.setDate(monday.getDate() + difference);

    monday.setHours(0, 0, 0, 0);


    // Calculate study time for each day
    const days = [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
    ];

    let weeklyTotalSeconds = 0;

    let mostProductiveDay = "--";

    let highestStudySeconds = 0;

    let elapsedDays = 0;


    days.forEach(function(dayName, index) {

        const currentDate = new Date(monday);

        currentDate.setDate(monday.getDate() + index);

        // Do not count future days
        if (currentDate > today) {
            return;
        }

        elapsedDays++;

        const dateKey =
            currentDate.getFullYear() + "-" +
            String(currentDate.getMonth() + 1).padStart(2, "0") + "-" +
            String(currentDate.getDate()).padStart(2, "0");


        const studySeconds = weeklyData[dateKey] || 0;

        weeklyTotalSeconds += studySeconds;


        // Find the most productive day
        if (studySeconds > highestStudySeconds) {

            highestStudySeconds = studySeconds;

            mostProductiveDay = dayName;

        }

    });


    // Convert total seconds into hours
    const weeklyHours = weeklyTotalSeconds / 3600;


    // Calculate daily average
    const dailyAverage = elapsedDays === 0
        ? 0
        : weeklyHours / elapsedDays;


    // Weekly study goal: 20 hours
    const weeklyGoal = 20;

    const goalPercentage = Math.min(
        Math.round((weeklyHours / weeklyGoal) * 100),
        100
    );


    // Update total weekly study hours
    document.getElementById("weeklyStudyHours").textContent =
        weeklyHours.toFixed(2) + " hrs";


    // Update daily average
    document.getElementById("dailyStudyAverage").textContent =
        dailyAverage.toFixed(2) + " hrs";


    // Update most productive day
    document.getElementById("mostProductiveDay").textContent =
        highestStudySeconds === 0
            ? "--"
            : mostProductiveDay;


    // Update weekly goal progress
    document.getElementById("weeklyGoalProgress").textContent =
        goalPercentage + "%";


    // Update weekly goal progress bar
    document.getElementById("weeklyGoalBar").style.width =
        goalPercentage + "%";

}


// Load weekly chart and insights
updateWeeklyChart();

updateWeeklyInsights();

displayDailyStudyInsights();


// ==========================================
// 8. SUBJECT ANALYTICS
// ==========================================

const SUBJECT_STORAGE_KEY = "studyverse_subjects";

const totalSubjectCount = document.getElementById("totalSubjectCount");

const subjectAnalyticsGrid = document.getElementById("subjectAnalyticsGrid");


// Get saved subjects
function getSavedSubjects() {

    return JSON.parse(
        localStorage.getItem(SUBJECT_STORAGE_KEY) || "[]"
    );

}

// Populate study subject dropdown
function populateStudySubjectSelect() {

    const subjectSelect = document.getElementById(
        "studySubjectSelect"
    );

    const subjects = getSavedSubjects();

    // Clear existing options
    subjectSelect.innerHTML = "";

    // Add default option
    const defaultOption = document.createElement("option");

    defaultOption.value = "";

    defaultOption.textContent = "Select a subject";

    subjectSelect.appendChild(defaultOption);

    // Add saved subjects
    subjects.forEach(function(subject) {

        const option = document.createElement("option");

        option.value = subject.name;

        option.textContent = subject.name;

        subjectSelect.appendChild(option);

    });

}

// Load subjects into dropdown
populateStudySubjectSelect();


// Display subject analytics
function displaySubjectAnalytics() {

    const subjects = getSavedSubjects();

    const tasks = getSavedTasks();

    // Update total subjects
    totalSubjectCount.textContent = subjects.length;

    // Clear previous cards
    subjectAnalyticsGrid.innerHTML = "";

    // Check whether subjects exist
    if (subjects.length === 0) {

        const message = document.createElement("p");

        message.classList.add("subject-analytics-empty");

        message.textContent =
            "No subjects yet. Add your first subject!";

        subjectAnalyticsGrid.appendChild(message);

        return;

    }

    // Create analytics for each subject
    subjects.forEach(function(subject) {

        const subjectTasks = tasks.filter(function(task) {

            return task.subject.trim().toLowerCase() ===
                subject.name.trim().toLowerCase();

        });

        const totalTasks = subjectTasks.length;

        const completedTasks = subjectTasks.filter(function(task) {
            return task.completed;
        }).length;

        const pendingTasks = totalTasks - completedTasks;

        const percentage = totalTasks === 0
            ? 0
            : Math.round((completedTasks / totalTasks) * 100);


        // Create subject card
        const card = document.createElement("div");

        card.classList.add("subject-analytics-card");


        // Subject heading
        const top = document.createElement("div");

        top.classList.add("subject-analytics-top");


        const colorDot = document.createElement("div");

        colorDot.classList.add("subject-color-dot");

        colorDot.style.backgroundColor =
            subject.color || "#20B9A0";


        const subjectName = document.createElement("h3");

        subjectName.classList.add("subject-analytics-name");

        subjectName.textContent = subject.name;


        const percentageText = document.createElement("span");

        percentageText.classList.add(
            "subject-analytics-percentage"
        );

        percentageText.textContent = percentage + "%";


        top.appendChild(colorDot);

        top.appendChild(subjectName);

        top.appendChild(percentageText);


        // Progress bar
        const progressTrack = document.createElement("div");

        progressTrack.classList.add(
            "subject-analytics-progress-track"
        );


        const progressFill = document.createElement("div");

        progressFill.classList.add(
            "subject-analytics-progress-fill"
        );

        progressFill.style.width = percentage + "%";

        progressFill.style.backgroundColor =
            subject.color || "#20B9A0";


        progressTrack.appendChild(progressFill);


        // Task details
        const details = document.createElement("div");

        details.classList.add("subject-analytics-details");


        const taskCount = document.createElement("span");

        taskCount.textContent = totalTasks + " Total Tasks";


        const completedCount = document.createElement("span");

        completedCount.textContent =
            completedTasks + " Completed";


        const pendingCount = document.createElement("span");

        pendingCount.textContent =
            pendingTasks + " Pending";


        details.appendChild(taskCount);

        details.appendChild(completedCount);

        details.appendChild(pendingCount);


        // Assemble card
        card.appendChild(top);

        card.appendChild(progressTrack);

        card.appendChild(details);


        subjectAnalyticsGrid.appendChild(card);

    });

}


// Load subject analytics
displaySubjectAnalytics();

// Load subject study time
displaySubjectStudyTime();


// Listen for changes from other tabs
window.addEventListener("storage", function(event) {

    if (
        event.key === SUBJECT_STORAGE_KEY ||
        event.key === TASK_STORAGE_KEY
    ) {

        displaySubjectAnalytics();

    }

});

