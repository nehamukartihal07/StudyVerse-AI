
// =====================================
// STUDYVERSE - ANALYTICS
// =====================================

const subjects = JSON.parse(
    localStorage.getItem("studyverse_subjects") || "[]"
);

const tasks = JSON.parse(
    localStorage.getItem("studyverse_tasks") || "[]"
);

const weeklyData = JSON.parse(
    localStorage.getItem("studyverse_weekly_data") || "{}"
);

const subjectTime = JSON.parse(
    localStorage.getItem("studyverse_subject_study_seconds") || "{}"
);

const totalSeconds = Number(
    localStorage.getItem("studyverse_total_seconds") || 0
);


// =====================================
// SUMMARY CARDS
// =====================================

function displayAnalyticsSummary() {

    const completed = tasks.filter(task => task.completed).length;

    const progress = tasks.length > 0
        ? Math.round((completed / tasks.length) * 100)
        : 0;

    document.getElementById("analyticsSubjects").textContent =
        subjects.length;

    document.getElementById("analyticsTasks").textContent =
        tasks.length;

    document.getElementById("analyticsCompleted").textContent =
        completed;

    document.getElementById("analyticsStudyHours").textContent =
        (totalSeconds / 3600).toFixed(2);

    document.getElementById("analyticsProgressBar").style.width =
        progress + "%";

    document.getElementById("analyticsProgressText").textContent =
        progress + "% completed (" + completed + " of " + tasks.length + " tasks)";

}


// =====================================
// SUBJECT TOPIC PROGRESS
// =====================================

function displayAnalyticsSubjectProgress() {

    const container = document.getElementById(
        "analyticsSubjectProgress"
    );

    container.innerHTML = "";

    if (subjects.length === 0) {
        container.textContent = "Add subjects to see your progress.";
        return;
    }

    subjects.forEach(function(subject) {

        const topics = subject.topics || [];

        const completed = topics.filter(
            topic => topic.completed
        ).length;

        const progress = topics.length > 0
            ? Math.round((completed / topics.length) * 100)
            : 0;

        const card = document.createElement("div");
        card.className = "analytics-subject-item";

        const heading = document.createElement("div");
        heading.className = "analytics-subject-heading";

        const name = document.createElement("strong");
        name.textContent = subject.name;

        const percentage = document.createElement("span");
        percentage.textContent = progress + "%";

        heading.append(name, percentage);

        const track = document.createElement("div");
        track.className = "analytics-subject-track";

        const fill = document.createElement("div");
        fill.className = "analytics-subject-fill";
        fill.style.width = progress + "%";

        track.appendChild(fill);

        const details = document.createElement("p");
        details.textContent =
            completed + " of " + topics.length + " topics completed";

        card.append(heading, track, details);
        container.appendChild(card);

    });

}


// =====================================
// WEEKLY STUDY CHART
// =====================================

function displayAnalyticsWeeklyChart() {

    const container = document.getElementById(
        "analyticsWeeklyChart"
    );

    container.innerHTML = "";

    const today = new Date();
    const monday = new Date(today);

    const day = today.getDay();
    monday.setDate(today.getDate() - (day === 0 ? 6 : day - 1));

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

    const dailyValues = [];

    for (let i = 0; i < 7; i++) {

        const date = new Date(monday);
        date.setDate(monday.getDate() + i);

        const key =
            date.getFullYear() + "-" +
            String(date.getMonth() + 1).padStart(2, "0") + "-" +
            String(date.getDate()).padStart(2, "0");

        dailyValues.push({
            day: days[i],
            hours: (weeklyData[key] || 0) / 3600
        });

    }

    const maximum = Math.max(
        1,
        ...dailyValues.map(item => item.hours)
    );

    dailyValues.forEach(function(item) {

        const column = document.createElement("div");
        column.className = "analytics-weekly-column";

        const value = document.createElement("span");
        value.textContent = item.hours.toFixed(1) + "h";

        const track = document.createElement("div");
        track.className = "analytics-weekly-track";

        const fill = document.createElement("div");
        fill.className = "analytics-weekly-fill";
        fill.style.height = (item.hours / maximum * 100) + "%";

        track.appendChild(fill);

        const label = document.createElement("span");
        label.textContent = item.day;

        column.append(value, track, label);
        container.appendChild(column);

    });

}


// =====================================
// SUBJECT-WISE STUDY TIME
// =====================================

function displayAnalyticsSubjectTime() {

    const container = document.getElementById(
        "analyticsSubjectTime"
    );

    container.innerHTML = "";

    const entries = subjects.map(function(subject) {

        return {
            name: subject.name,
            seconds: Number(subjectTime[subject.name] || 0)
        };

    });

    const total = entries.reduce(
        (sum, item) => sum + item.seconds,
        0
    );

    if (entries.length === 0) {
        container.textContent = "Add subjects to see study time.";
        return;
    }

    entries.forEach(function(item) {

        const percentage = total > 0
            ? Math.round((item.seconds / total) * 100)
            : 0;

        const card = document.createElement("div");
        card.className = "analytics-subject-item";

        const heading = document.createElement("div");
        heading.className = "analytics-subject-heading";

        const name = document.createElement("strong");
        name.textContent = item.name;

        const time = document.createElement("span");
        time.textContent =
            (item.seconds / 3600).toFixed(2) + " hrs";

        heading.append(name, time);

        const track = document.createElement("div");
        track.className = "analytics-subject-track";

        const fill = document.createElement("div");
        fill.className = "analytics-subject-fill";
        fill.style.width = percentage + "%";

        track.appendChild(fill);

        card.append(heading, track);
        container.appendChild(card);

    });

}


// =====================================
// INITIALIZE ANALYTICS
// =====================================

displayAnalyticsSummary();
displayAnalyticsSubjectProgress();
displayAnalyticsWeeklyChart();
displayAnalyticsSubjectTime();
