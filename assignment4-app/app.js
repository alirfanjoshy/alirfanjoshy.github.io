let appData = null;
let deferredPrompt = null;

const topicSelect = document.getElementById("topicSelect");
const topicTitle = document.getElementById("topicTitle");
const topicDescription = document.getElementById("topicDescription");
const factList = document.getElementById("factList");
const playAudioButton = document.getElementById("playAudioButton");
const imagePanel = document.getElementById("imagePanel");
const imageLabel = document.getElementById("imageLabel");
const userProfile = document.getElementById("userProfile");
const installButton = document.getElementById("installButton");
const statusBadge = document.getElementById("statusBadge");

function speak(textToSay) {
    if (!textToSay) {
        return;
    }

    window.speechSynthesis.cancel();
    const message = new SpeechSynthesisUtterance(textToSay);
    message.pitch = 1.1;
    message.rate = 0.96;
    window.speechSynthesis.speak(message);
}

function setStatus(text) {
    statusBadge.textContent = text;
}

function renderTopic(topic) {
    topicTitle.textContent = topic.title;
    topicDescription.textContent = topic.description;
    imageLabel.textContent = topic.imageLabel;
    imagePanel.style.background = `radial-gradient(circle at top left, rgba(255,255,255,0.2), transparent 28%), linear-gradient(145deg, ${topic.imageAccent}, #13254b)`;
    factList.innerHTML = topic.facts.map((fact) => `<li>${fact}</li>`).join("");
    playAudioButton.onclick = function () {
        speak(topic.audioText);
    };
}

function populateTopics(data) {
    topicSelect.innerHTML = '<option value="">-- Select a Topic --</option>';

    data.topics.forEach((topic) => {
        const option = document.createElement("option");
        option.value = topic.id;
        option.textContent = topic.title;
        topicSelect.appendChild(option);
    });

    userProfile.textContent = `${data.user.name} • ${data.user.level}`;

    topicSelect.addEventListener("change", function () {
        const selectedTopic = data.topics.find((topic) => topic.id === topicSelect.value);

        if (selectedTopic) {
            renderTopic(selectedTopic);
            setStatus("Lesson loaded");
        } else {
            topicTitle.textContent = "Choose a topic to begin";
            topicDescription.textContent = "The lesson content will appear here after you choose a topic from the menu.";
            imageLabel.textContent = "Select a topic";
            imagePanel.style.background = "linear-gradient(145deg, #26497d, #13254b)";
            factList.innerHTML = "";
            playAudioButton.onclick = null;
            setStatus("Waiting for topic");
        }
    });
}

async function loadTopics() {
    const response = await fetch("./data/topics.json");
    appData = await response.json();
    populateTopics(appData);
    setStatus("Ready offline after first load");
}

window.addEventListener("beforeinstallprompt", function (event) {
    event.preventDefault();
    deferredPrompt = event;
    installButton.hidden = false;
    setStatus("Install available");
});

installButton.addEventListener("click", async function () {
    if (!deferredPrompt) {
        return;
    }

    deferredPrompt.prompt();
    await deferredPrompt.userChoice;
    deferredPrompt = null;
    installButton.hidden = true;
    setStatus("Install prompt used");
});

window.addEventListener("appinstalled", function () {
    installButton.hidden = true;
    setStatus("App installed");
});

if ("serviceWorker" in navigator) {
    window.addEventListener("load", function () {
        navigator.serviceWorker.register("./sw.js");
    });
}

loadTopics().catch(function () {
    setStatus("Could not load topics");
});
