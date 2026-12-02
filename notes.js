
const NOTES_KEY = "studyverse_notes";
const SUBJECTS_KEY = "studyverse_subjects";

const notesForm = document.getElementById("notesForm");
const notesList = document.getElementById("notesList");
const noteSubject = document.getElementById("noteSubject");
const notesSearch = document.getElementById("notesSearch");

let notes = JSON.parse(localStorage.getItem(NOTES_KEY) || "[]");
let editingNoteId = null;


// Load subjects
function loadNoteSubjects() {

    const subjects = JSON.parse(
        localStorage.getItem(SUBJECTS_KEY) || "[]"
    );

    subjects.forEach(function(subject) {

        const option = document.createElement("option");
        option.value = subject.name;
        option.textContent = subject.name;

        noteSubject.appendChild(option);

    });
}


// Save notes
function saveNotes() {

    localStorage.setItem(NOTES_KEY, JSON.stringify(notes));

}


// Display notes
function displayNotes(searchText = "") {

    notesList.innerHTML = "";

    const filteredNotes = notes.filter(function(note) {

        const search = searchText.toLowerCase();

        return (
            note.title.toLowerCase().includes(search) ||
            note.subject.toLowerCase().includes(search) ||
            note.content.toLowerCase().includes(search)
        );

    });

    document.getElementById("notesCount").textContent =
        notes.length + (notes.length === 1 ? " note saved" : " notes saved");

    if (filteredNotes.length === 0) {

        const empty = document.createElement("p");
        empty.className = "schedule-empty";
        empty.textContent = notes.length === 0
            ? "No notes yet. Create your first note!"
            : "No matching notes found.";

        notesList.appendChild(empty);
        return;
    }

    filteredNotes.forEach(function(note) {

        const card = document.createElement("div");
        card.className = "note-card";

        const title = document.createElement("h3");
        title.textContent = note.title;

        const subject = document.createElement("span");
        subject.className = "note-subject";
        subject.textContent = note.subject;

        const content = document.createElement("p");
        content.className = "note-content";
        content.textContent = note.content;

        const actions = document.createElement("div");
        actions.className = "note-actions";

        const editButton = document.createElement("button");
        editButton.textContent = "Edit";
        editButton.className = "note-edit-btn";

        editButton.addEventListener("click", function() {
            editNote(note.id);
        });

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";
        deleteButton.className = "note-delete-btn";

        deleteButton.addEventListener("click", function() {
            deleteNote(note.id);
        });

        actions.append(editButton, deleteButton);
        card.append(title, subject, content, actions);
        notesList.appendChild(card);

    });

}


// Add or update a note
notesForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const title = document.getElementById("noteTitle").value.trim();
    const subject = noteSubject.value;
    const content = document.getElementById("noteContent").value.trim();

    if (!title || !subject || !content) {
        alert("Please fill in all fields.");
        return;
    }

    if (editingNoteId !== null) {

        const note = notes.find(function(item) {
            return item.id === editingNoteId;
        });

        if (note) {
            note.title = title;
            note.subject = subject;
            note.content = content;
        }

    } else {

        notes.push({
            id: Date.now(),
            title: title,
            subject: subject,
            content: content
        });

    }

    saveNotes();
    displayNotes(notesSearch.value);
    resetNotesForm();

    alert("Note saved successfully!");

});


// Edit a note
function editNote(id) {

    const note = notes.find(function(item) {
        return item.id === id;
    });

    if (!note) return;

    editingNoteId = id;

    document.getElementById("noteTitle").value = note.title;
    noteSubject.value = note.subject;
    document.getElementById("noteContent").value = note.content;

    document.getElementById("notesFormHeading").textContent = "Edit Note";
    document.getElementById("saveNoteBtn").textContent = "Update Note";
    document.getElementById("cancelEditBtn").hidden = false;

    document.querySelector(".notes-form-card").scrollIntoView({
        behavior: "smooth"
    });

}


// Delete a note
function deleteNote(id) {

    if (!confirm("Are you sure you want to delete this note?")) {
        return;
    }

    notes = notes.filter(function(note) {
        return note.id !== id;
    });

    saveNotes();
    displayNotes(notesSearch.value);

}


// Reset form
function resetNotesForm() {

    notesForm.reset();
    editingNoteId = null;

    document.getElementById("notesFormHeading").textContent =
        "Create a New Note";

    document.getElementById("saveNoteBtn").textContent = "Save Note";
    document.getElementById("cancelEditBtn").hidden = true;

}


// Cancel editing
document.getElementById("cancelEditBtn").addEventListener("click", function() {
    resetNotesForm();
});


// Search notes
notesSearch.addEventListener("input", function() {
    displayNotes(notesSearch.value);
});


// Initial setup
loadNoteSubjects();
displayNotes();
