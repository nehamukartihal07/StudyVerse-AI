
const SCHEDULE_KEY = "studyverse_schedules";
const SUBJECT_KEY = "studyverse_subjects";

const scheduleForm = document.getElementById("scheduleForm");
const scheduleList = document.getElementById("scheduleList");
const scheduleSubject = document.getElementById("scheduleSubject");
const scheduleDate = document.getElementById("scheduleDate");

let schedules = JSON.parse(
    localStorage.getItem(SCHEDULE_KEY) || "[]"
);

// Set minimum date to today
const today = new Date();
const todayString =
    today.getFullYear() + "-" +
    String(today.getMonth() + 1).padStart(2, "0") + "-" +
    String(today.getDate()).padStart(2, "0");

scheduleDate.min = todayString;


// Load saved subjects into dropdown
function loadScheduleSubjects() {

    const subjects = JSON.parse(
        localStorage.getItem(SUBJECT_KEY) || "[]"
    );

    scheduleSubject.innerHTML =
        '<option value="">Select a subject</option>';

    subjects.forEach(function(subject) {

        const option = document.createElement("option");
        option.value = subject.name;
        option.textContent = subject.name;

        scheduleSubject.appendChild(option);

    });
}


// Save schedules
function saveSchedules() {

    localStorage.setItem(
        SCHEDULE_KEY,
        JSON.stringify(schedules)
    );

}


// Display schedules
function displaySchedules() {

    scheduleList.innerHTML = "";

    document.getElementById("scheduleCount").textContent =
        schedules.length + (schedules.length === 1 ? " Session" : " Sessions");

    if (schedules.length === 0) {

        scheduleList.innerHTML =
            '<p class="schedule-empty">No study sessions yet. Add your first session!</p>';

        return;
    }

    const sortedSchedules = [...schedules].sort(function(a, b) {
        return (a.date + a.startTime).localeCompare(b.date + b.startTime);
    });

    sortedSchedules.forEach(function(session) {

        const card = document.createElement("div");
        card.className = "schedule-card";

        const details = document.createElement("div");
        details.className = "schedule-details";

        const title = document.createElement("h3");
        title.textContent = session.title;

        const subject = document.createElement("p");
        subject.textContent = "📚 " + session.subject;

        const date = document.createElement("p");
        date.textContent = "📅 " + session.date;

        const time = document.createElement("p");
        time.textContent =
            "◷ " + session.startTime + " – " + session.endTime;

        details.append(title, subject, date, time);

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "schedule-delete-btn";

        deleteButton.addEventListener("click", function() {

            const confirmed = confirm(
                "Are you sure you want to delete this study session?"
            );

            if (!confirmed) return;

            schedules = schedules.filter(function(item) {
                return item.id !== session.id;
            });

            saveSchedules();
            displaySchedules();

        });

        card.append(details, deleteButton);
        scheduleList.appendChild(card);

    });

}


// Add a new study session
scheduleForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("scheduleTitle").value.trim();
    const subject = scheduleSubject.value;
    const date = scheduleDate.value;
    const startTime = document.getElementById("scheduleStart").value;
    const endTime = document.getElementById("scheduleEnd").value;

    if (!title || !subject || !date || !startTime || !endTime) {
        alert("Please fill in all the fields.");
        return;
    }

    if (endTime <= startTime) {
        alert("End time must be later than start time.");
        return;
    }

    const newSession = {
        id: Date.now(),
        title: title,
        subject: subject,
        date: date,
        startTime: startTime,
        endTime: endTime
    };

    schedules.push(newSession);

    saveSchedules();
    displaySchedules();

    scheduleForm.reset();
    scheduleDate.min = todayString;

    alert("Study session added successfully!");

});


// Initial setup
loadScheduleSubjects();
displaySchedules();
