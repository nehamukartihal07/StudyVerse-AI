
// =====================================
// STUDYVERSE - AI STUDY ASSISTANT
// Powered by Ollama + Llama 3
// =====================================

const chatForm = document.getElementById("chatForm");
const chatInput = document.getElementById("chatInput");
const chatMessages = document.getElementById("chatMessages");
const clearChatBtn = document.getElementById("clearChatBtn");

const CHAT_KEY = "studyverse_assistant_chat";

const API_URL = "http://127.0.0.1:5000/api/chat";


// =====================================
// CREATE A CHAT MESSAGE
// =====================================

function addMessage(message, sender) {

    const messageRow = document.createElement("div");

    messageRow.className =
        "chat-message " +
        (sender === "user" ? "user-message" : "assistant-message");

    const avatar = document.createElement("div");

    avatar.className = "message-avatar";

    avatar.textContent = sender === "user" ? "S" : "✧";

    const bubble = document.createElement("div");

    bubble.className = "message-bubble";

    bubble.textContent = message;

    messageRow.append(avatar, bubble);

    chatMessages.appendChild(messageRow);

    chatMessages.scrollTop = chatMessages.scrollHeight;

}


// =====================================
// SAVE CONVERSATION
// =====================================

function saveChat() {

    const conversation = [];

    document.querySelectorAll(".chat-message").forEach(function(row) {

        const sender = row.classList.contains("user-message")
            ? "user"
            : "assistant";

        const bubble = row.querySelector(".message-bubble");

        if (bubble) {

            conversation.push({
                sender: sender,
                message: bubble.textContent
            });

        }

    });

    localStorage.setItem(
        CHAT_KEY,
        JSON.stringify(conversation)
    );

}


// =====================================
// LOAD PREVIOUS CONVERSATION
// =====================================

function loadChat() {

    const conversation = JSON.parse(
        localStorage.getItem(CHAT_KEY) || "[]"
    );

    if (conversation.length === 0) return;

    chatMessages.innerHTML = "";

    conversation.forEach(function(item) {

        addMessage(item.message, item.sender);

    });

}


// =====================================
// GET CONVERSATION HISTORY
// =====================================

function getConversationHistory() {

    const history = [];

    document.querySelectorAll(".chat-message").forEach(function(row) {

        const sender = row.classList.contains("user-message")
            ? "user"
            : "assistant";

        const bubble = row.querySelector(".message-bubble");

        if (bubble && bubble.textContent.trim()) {

            history.push({
                role: sender,
                content: bubble.textContent
            });

        }

    });

    return history.slice(-10);

}


// =====================================
// SEND MESSAGE TO LOCAL AI
// =====================================

async function sendMessage(message) {

    const history = getConversationHistory();

    addMessage(message, "user");

    saveChat();

    chatInput.value = "";

    chatInput.disabled = true;

    try {

        const response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify({

                message: message,

                history: history

            })

        });

        const data = await response.json();

        if (!response.ok) {

            throw new Error(
                data.error || "Unable to get an AI response."
            );

        }

        addMessage(data.reply, "assistant");

        saveChat();

    }

    catch (error) {

        console.error("StudyVerse AI Error:", error);

        addMessage(
            "Sorry! I couldn't connect to StudyVerse AI. " +
            error.message +
            " Please check that Ollama and the Flask backend are running.",
            "assistant"
        );

        saveChat();

    }

    finally {

        chatInput.disabled = false;

        chatInput.focus();

    }

}


// =====================================
// SUBMIT CHAT MESSAGE
// =====================================

chatForm.addEventListener("submit", function(event) {

    event.preventDefault();

    const message = chatInput.value.trim();

    if (!message || chatInput.disabled) return;

    sendMessage(message);

});


// =====================================
// SUGGESTED QUESTIONS
// =====================================

document.querySelectorAll(".suggestion-btn").forEach(function(button) {

    button.addEventListener("click", function() {

        chatInput.value = button.dataset.prompt;

        chatInput.focus();

    });

});


// =====================================
// CLEAR CONVERSATION
// =====================================

clearChatBtn.addEventListener("click", function() {

    if (!confirm("Clear your entire conversation?")) return;

    localStorage.removeItem(CHAT_KEY);

    chatMessages.innerHTML = "";

    addMessage(
        "Hello! I'm StudyVerse AI, your personal study assistant. " +
        "Ask me anything about academics, programming, study planning or productivity!",
        "assistant"
    );

    saveChat();

});


// =====================================
// INITIAL SETUP
// =====================================

loadChat();

