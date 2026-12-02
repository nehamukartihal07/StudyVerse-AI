
// =====================================
// STUDYVERSE - SETTINGS
// =====================================

const SETTINGS_KEY = "studyverse_user_settings";

const settingsForm = document.getElementById("settingsForm");

const displayName = document.getElementById("displayName");
const dailyGoal = document.getElementById("dailyGoal");
const weeklyGoal = document.getElementById("weeklyGoal");
const reminderTime = document.getElementById("reminderTime");

const settingsMessage = document.getElementById("settingsMessage");

const defaultSettings = {
    name: "Student",
    dailyGoal: 3,
    weeklyGoal: 20,
    reminderTime: ""
};


// Load saved settings
function loadSettings() {

    const savedSettings = JSON.parse(
        localStorage.getItem(SETTINGS_KEY) || "null"
    );

    const settings = savedSettings || defaultSettings;

    displayName.value = settings.name;
    dailyGoal.value = settings.dailyGoal;
    weeklyGoal.value = settings.weeklyGoal;
    reminderTime.value = settings.reminderTime || "";

}


// Save settings
settingsForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const name = displayName.value.trim();
    const daily = Number(dailyGoal.value);
    const weekly = Number(weeklyGoal.value);

    if (!name || daily < 1 || daily > 24 || weekly < 1 || weekly > 168) {
        alert("Please enter valid settings.");
        return;
    }

    const settings = {
        name: name,
        dailyGoal: daily,
        weeklyGoal: weekly,
        reminderTime: reminderTime.value
    };

    localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify(settings)
    );

    settingsMessage.textContent = "Settings saved successfully!";
    settingsMessage.style.color = "#238C78";

});


// Reset settings
document.getElementById("resetSettingsBtn").addEventListener("click", function() {

    if (!confirm("Reset all settings to their default values?")) {
        return;
    }

    localStorage.setItem(
        SETTINGS_KEY,
        JSON.stringify(defaultSettings)
    );

    loadSettings();

    settingsMessage.textContent = "Settings restored to defaults.";
    settingsMessage.style.color = "#238C78";

});


// Initial setup
loadSettings();
