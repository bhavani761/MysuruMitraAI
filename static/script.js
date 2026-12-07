
// ==========================================
// MYSURU MITRA AI - CHAT + VOICE ASSISTANT
// ==========================================

const chatMessages = document.getElementById("chatMessages");
const userInput = document.getElementById("userInput");
const sendButton = document.getElementById("sendButton");

const micButton = document.getElementById("micButton");
const voiceLanguage = document.getElementById("voiceLanguage");
const voiceStatus = document.getElementById("voiceStatus");
const autoSpeak = document.getElementById("autoSpeak");

let recognition = null;
let isRecognizing = false;

// ==========================================
// ADD MESSAGE TO CHAT
// ==========================================

function addMessage(message, sender) {
    const messageDiv = document.createElement("div");
    messageDiv.className = `message ${sender}`;

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = sender === "bot" ? "🤖" : "👤";

    const bubble = document.createElement("div");
    bubble.className = "bubble";

    const messageText = document.createElement("div");
    messageText.textContent = message;

    bubble.appendChild(messageText);

    // Add Listen button to AI responses
    if (sender === "bot") {
        const listenButton = document.createElement("button");
        listenButton.className = "listen-button";
        listenButton.textContent = "🔊 Listen";

        listenButton.onclick = function () {
            speakAnswer(message);
        };

        bubble.appendChild(listenButton);
    }

    messageDiv.appendChild(avatar);
    messageDiv.appendChild(bubble);

    chatMessages.appendChild(messageDiv);
    chatMessages.scrollTop = chatMessages.scrollHeight;

    return messageDiv;
}

// ==========================================
// LOADING MESSAGE
// ==========================================

function showLoading() {
    const loading = document.createElement("div");
    loading.className = "message bot";
    loading.id = "loadingMessage";

    const avatar = document.createElement("div");
    avatar.className = "avatar";
    avatar.textContent = "🤖";

    const bubble = document.createElement("div");
    bubble.className = "bubble";
    bubble.textContent = "Mysuru Mitra is thinking...";

    loading.appendChild(avatar);
    loading.appendChild(bubble);

    chatMessages.appendChild(loading);
    chatMessages.scrollTop = chatMessages.scrollHeight;
}

function removeLoading() {
    const loading = document.getElementById("loadingMessage");

    if (loading) {
        loading.remove();
    }
}

// ==========================================
// SEND MESSAGE TO GEMINI
// ==========================================

async function sendMessage() {
    const message = userInput.value.trim();

    if (!message) {
        return;
    }

    // Stop any previous AI speech
    if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
    }

    addMessage(message, "user");

    userInput.value = "";
    sendButton.disabled = true;

    showLoading();

    try {
        const response = await fetch("/chat", {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                message: message
            })
        });

        const data = await response.json();

        removeLoading();

        if (!response.ok) {
            throw new Error(data.reply || "Chat request failed.");
        }

        const answer = data.reply || "Sorry, I couldn't generate an answer.";

        addMessage(answer, "bot");

        // Automatically speak AI answer
        if (autoSpeak && autoSpeak.checked) {
            speakAnswer(answer);
        }

    } catch (error) {
        removeLoading();

        console.error("Chat Error:", error);

        addMessage(
            "Sorry! Something went wrong. Please try again.",
            "bot"
        );

    } finally {
        sendButton.disabled = false;
        userInput.focus();
    }
}

// ==========================================
// SUGGESTION QUESTIONS
// ==========================================

function askQuestion(question) {
    userInput.value = question;
    sendMessage();
}

// ==========================================
// TEXT TO SPEECH - AI VOICE REPLY
// ==========================================

function speakAnswer(text) {
    if (!("speechSynthesis" in window)) {
        voiceStatus.textContent =
            "Your browser does not support voice output.";
        return;
    }

    window.speechSynthesis.cancel();

    const utterance = new SpeechSynthesisUtterance(text);

    const selectedLanguage = voiceLanguage
        ? voiceLanguage.value
        : "en-IN";

    utterance.lang = selectedLanguage;
    utterance.rate = 0.95;
    utterance.pitch = 1;

    utterance.onstart = function () {
        voiceStatus.textContent = "🔊 Speaking AI answer...";
    };

    utterance.onend = function () {
        voiceStatus.textContent = "AI voice reply completed.";
    };

    utterance.onerror = function (event) {
        console.error("Speech Error:", event.error);
        voiceStatus.textContent =
            "Voice output could not be played.";
    };

    window.speechSynthesis.speak(utterance);
}

// ==========================================
// SPEECH RECOGNITION - VOICE INPUT
// ==========================================

function startVoiceRecognition() {

    const SpeechRecognition =
        window.SpeechRecognition ||
        window.webkitSpeechRecognition;

    if (!SpeechRecognition) {
        voiceStatus.textContent =
            "Voice input is not supported. Please use Chrome or Edge.";
        return;
    }

    if (isRecognizing) {
        return;
    }

    recognition = new SpeechRecognition();

    recognition.lang = voiceLanguage.value;
    recognition.interimResults = false;
    recognition.maxAlternatives = 1;

    recognition.onstart = function () {
        isRecognizing = true;

        micButton.classList.add("recording");

        voiceStatus.textContent =
            "🎤 Listening... Speak now!";
    };

    recognition.onresult = function (event) {

        const transcript =
            event.results[0][0].transcript;

        userInput.value = transcript;

        voiceStatus.textContent =
            "You said: " + transcript;

        // Send recognized speech to Gemini
        sendMessage();
    };

    recognition.onerror = function (event) {

        console.error("Voice Recognition Error:", event.error);

        if (event.error === "not-allowed") {
            voiceStatus.textContent =
                "Microphone permission denied. Allow microphone access.";
        } else if (event.error === "no-speech") {
            voiceStatus.textContent =
                "No speech detected. Please try again.";
        } else if (event.error === "network") {
            voiceStatus.textContent =
                "Voice recognition network error. Please try again.";
        } else {
            voiceStatus.textContent =
                "Voice error: " + event.error;
        }
    };

    recognition.onend = function () {

        isRecognizing = false;

        micButton.classList.remove("recording");

    };

    try {
        recognition.start();
    } catch (error) {
        console.error("Microphone Start Error:", error);

        isRecognizing = false;
        micButton.classList.remove("recording");

        voiceStatus.textContent =
            "Could not start microphone. Please try again.";
    }
}

// ==========================================
// ENTER KEY TO SEND MESSAGE
// ==========================================

userInput.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        event.preventDefault();
        sendMessage();
    }

});

// ==========================================
// LANGUAGE CHANGE
// ==========================================

voiceLanguage.addEventListener("change", function () {

    const languageNames = {
        "en-IN": "English",
        "kn-IN": "Kannada",
        "hi-IN": "Hindi"
    };

    voiceStatus.textContent =
        "Voice language changed to " +
        languageNames[voiceLanguage.value];

});

// ==========================================
// INITIAL STATUS
// ==========================================

voiceStatus.textContent =
    "Choose a language and click the microphone to speak.";
