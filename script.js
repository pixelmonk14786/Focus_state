let timerInterval = null;
let isRunning = false;
let completedSessions =
    Number(
        localStorage.getItem("completedSessions")
    ) || 0;

let currentMode = "pomodoro";

let durations = {
    pomodoro: 25 * 60,
    short: 5 * 60,
    long: 15 * 60
};

let remainingSeconds = durations.pomodoro;
let totalSeconds = durations.pomodoro;


// ===============================
// GET HTML ELEMENTS
// ===============================

const timerDisplay = document.getElementById("timer");
const modeLabel = document.getElementById("modeLabel");
const startButton = document.getElementById("startButton");
const progressBar = document.getElementById("progressBar");
const sessionCount = document.getElementById("sessionCount");

const backgroundVideo =
    document.getElementById("backgroundVideo");

const darkOverlay =
    document.getElementById("darkOverlay");

const settingsPanel =
    document.getElementById("settingsPanel");


// ===============================
// UPDATE TIMER
// ===============================

function updateDisplay() {

   let hours = Math.floor(remainingSeconds / 3600);

let minutes = Math.floor((remainingSeconds % 3600) / 60);

let seconds = remainingSeconds % 60;

hours = String(hours).padStart(2, "0");
minutes = String(minutes).padStart(2, "0");
seconds = String(seconds).padStart(2, "0");

timerDisplay.textContent =
    `${hours}:${minutes}:${seconds}`;

    let progress =
        ((totalSeconds - remainingSeconds)
        / totalSeconds) * 100;

    progressBar.style.setProperty("--progress", `${progress}%`);
}


// ===============================
// START / PAUSE
// ===============================

function toggleTimer() {

    if (isRunning) {
        pauseTimer();
    } else {
        startTimer();
    }

}


// ===============================
// START TIMER
// ===============================

function startTimer() {

    if (isRunning) return;
    if (remainingSeconds <= 0) remainingSeconds = totalSeconds;

    isRunning = true;
    startButton.textContent = "Pause";

    // Use the clock, so background tabs don't slow the timer down
    const endTime = Date.now() + remainingSeconds * 1000;

    timerInterval = setInterval(() => {
        remainingSeconds = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));
        updateDisplay();
        if (remainingSeconds === 0) completeTimer();
    }, 250);

}


// ===============================
// PAUSE TIMER
// ===============================

function pauseTimer() {

    isRunning = false;

    startButton.textContent = "Start";

    clearInterval(timerInterval);

}


// ===============================
// RESET TIMER
// ===============================

function resetTimer() {

    pauseTimer();

    remainingSeconds = totalSeconds;

    updateDisplay();

}


// ===============================
// CHANGE MODE
// ===============================

function changeMode(mode, autoStart = false) {

    pauseTimer();

    currentMode = mode;
    document.body.dataset.mode = mode;

    remainingSeconds = durations[mode];

    totalSeconds = durations[mode];


    document
        .querySelectorAll(".mode-button")
        .forEach(button => {

            button.classList.remove("active");

        });


    if (mode === "pomodoro") {

        document
            .getElementById("pomodoroMode")
            .classList.add("active");

        modeLabel.textContent = "Focus time";

    }


    if (mode === "short") {

        document
            .getElementById("shortBreakMode")
            .classList.add("active");

        modeLabel.textContent = "Short break";

    }


    if (mode === "long") {

        document
            .getElementById("longBreakMode")
            .classList.add("active");

        modeLabel.textContent = "Long break";

    }


    updateDisplay();

if (autoStart) {
    startTimer();
}

}


// ===============================
// TIMER COMPLETE
// ===============================

function completeTimer() {

    pauseTimer();

    // =========================
    // POMODORO COMPLETED
    // =========================
    if (currentMode === "pomodoro") {

        playCompletionSound();


    showNotification(
        " Focus session complete!",
        "Great work! Time for a break. "
    );

        recordSession(totalSeconds);

        // =========================
        // NEXT BREAK
        // =========================

        if (completedSessions % 4 === 0) {

            changeMode("long", true);

        } else {
            changeMode("short", true);
        }

      } else {

        playBreakSound();

        showNotification(
            "☕ Break complete!",
            "Ready for another focus session? 🔥"
        );

        // Keep your existing break logic here
    }

}



// ===============================
// COMPLETION SOUND
// ===============================
function playCompletionSound() {
    const audio = new Audio("Sounds/SessionComplete.wav");

    audio.volume = 0.8;

    audio.play().catch(() => {
        console.log("Custom notification sound could not play.");
    });
}

//BREAKSOUND

function playBreakSound() {
    const audio = new Audio("Sounds/break.wav");

    audio.volume = 1.0;

    audio.play().catch(() => {
        console.log("Break sound could not play.");
    });
}

let themeAudio = null;

function playThemeSound(soundFile) {

    if (themeAudio) {
        themeAudio.pause();
        themeAudio.currentTime = 0;
    }

    const slider =
        document.getElementById("volumeSlider");

    themeAudio = new Audio("Sounds/" + soundFile);

    themeAudio.loop = true;

    themeAudio.volume = slider
        ? Number(slider.value)
        : 0.5;

    themeAudio.muted = backgroundVideo.muted;

    themeAudio.play().catch(() => {
        console.log("Theme sound could not play.");
    });
}
// ===============================
// SETTINGS
// ===============================

function toggleSettings() {

    settingsPanel.classList.toggle("show");

}


function applySettings() {

    const pomodoro =
        Number(
            document.getElementById(
                "pomodoroDuration"
            ).value
        );


    const shortBreak =
        Number(
            document.getElementById(
                "shortDuration"
            ).value
        );


    const longBreak =
        Number(
            document.getElementById(
                "longDuration"
            ).value
        );


    if (![pomodoro, shortBreak, longBreak].every(n => Number.isInteger(n) && n >= 1 && n <= 120)) {
        alert("Enter whole minutes between 1 and 120.");
        return;
    }

    durations.pomodoro = pomodoro * 60;

    durations.short = shortBreak * 60;

    durations.long = longBreak * 60;


    changeMode(currentMode);

}


// ===============================
// CHANGE BACKGROUND VIDEO
// ===============================

function changeBackground() {

    const selector =
        document.getElementById(
            "videoSelector"
        );


    backgroundVideo.src = selector.value + ".mp4";

    backgroundVideo.load();

    backgroundVideo.play().catch(() => console.log("Video could not play."));
        const selectedVideo = selector.value.toLowerCase();

    if (selectedVideo.includes("city")) {
        playThemeSound("Sounds/City.wav");
    } 
    else if (selectedVideo.includes("rain")) {
        playThemeSound("Sounds/Raining.wav");
    } 
    else if (selectedVideo.includes("nature")) {
        playThemeSound("Sounds/Nature.wav");
    } 
    else if (selectedVideo.includes("ocean")) {
        playThemeSound("Sounds/OceanWaves.wav");
    }

}


// ===============================
// CHANGE VOLUME
// ===============================

function changeVolume() {

    const slider =
        document.getElementById(
            "volumeSlider"
        );


    backgroundVideo.volume = slider.value;
     if (themeAudio) {
        themeAudio.volume = slider.value;
    }
}


// ===============================
// MUTE / UNMUTE
// ===============================

function toggleMute() {

    const muteButton =
        document.getElementById(
            "muteButton"
        );


    backgroundVideo.muted =
        !backgroundVideo.muted;

        if (themeAudio) {
    themeAudio.muted = backgroundVideo.muted;
}

    if (backgroundVideo.muted) {

        muteButton.textContent =
            "Unmute";

    } else {

        muteButton.textContent =
            "Mute";

    }

}


// ===============================
// DARKNESS
// ===============================

function changeOverlay() {

    const slider =
        document.getElementById(
            "overlaySlider"
        );


    darkOverlay.style.background =
        `rgba(0, 0, 0, ${slider.value})`;

}


// ===============================
// INITIAL SETUP
// ===============================

updateDisplay();

backgroundVideo.volume = 0.5;
backgroundVideo.muted = true;
// ===============================
// SAVE TASK
// ===============================

const taskInput =
    document.getElementById("taskInput");


taskInput.addEventListener("input", function () {

    localStorage.setItem(
        "pomodoroTask",
        taskInput.value
    );

});


// ===============================
// LOAD TASK
// ===============================

const savedTask =
    localStorage.getItem("pomodoroTask");


if (savedTask) {

    taskInput.value = savedTask;

}
function resetSessions() {
    if (!confirm("Reset the total session count? Your daily history is kept.")) return;
    completedSessions = 0;
    localStorage.setItem("completedSessions", 0);
    renderStats();
}

// =========================
// STATISTICS
// =========================

let weeklyChart = null;

// Local calendar date as YYYY-MM-DD (toISOString would give the UTC date)
function getDateKey(daysAgo = 0) {
    const date = new Date();
    date.setDate(date.getDate() - daysAgo);
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");
    return `${date.getFullYear()}-${month}-${day}`;
}

function loadSessions() {
    try {
        const saved = JSON.parse(localStorage.getItem("focusSessions"));
        return Array.isArray(saved) ? saved : [];
    } catch {
        return [];
    }
}

// Called only when a focus session finishes naturally
function recordSession(seconds) {
    const today = getDateKey();

    const sessions = loadSessions();
    sessions.push({ date: today, duration: seconds, completedAt: Date.now() });
    localStorage.setItem("focusSessions", JSON.stringify(sessions));

    completedSessions = (Number(localStorage.getItem("completedSessions")) || 0) + 1;
    localStorage.setItem("completedSessions", completedSessions);

    const focusTime = (Number(localStorage.getItem("focusTime")) || 0) + seconds;
    localStorage.setItem("focusTime", focusTime);

    const lastDate = localStorage.getItem("lastSessionDate");
    if (lastDate !== today) {
        const streak = Number(localStorage.getItem("streak")) || 0;
        localStorage.setItem("streak", lastDate === getDateKey(1) ? streak + 1 : 1);
        localStorage.setItem("lastSessionDate", today);
    }

    renderStats();
}

function formatTime(seconds) {
    const minutes = Math.round(seconds / 60);
    if (minutes < 60) return `${minutes}m`;
    return `${Math.floor(minutes / 60)}h ${minutes % 60}m`;
}

function setText(id, value) {
    document.getElementById(id).textContent = value;
}

function renderStats() {
    // Add up the seconds for each date
    const totals = {};
    const counts = {};
    loadSessions().forEach(session => {
        totals[session.date] = (totals[session.date] || 0) + session.duration;
        counts[session.date] = (counts[session.date] || 0) + 1;
    });

    // Last seven days, oldest first
    const week = [6, 5, 4, 3, 2, 1, 0].map(daysAgo => {
        const key = getDateKey(daysAgo);
        return { key, seconds: totals[key] || 0 };
    });
    const weekTotal = week.reduce((sum, day) => sum + day.seconds, 0);
    const best = Object.keys(totals).sort((a, b) => totals[b] - totals[a])[0];

    const lastDate = localStorage.getItem("lastSessionDate");
    const streakAlive = lastDate === getDateKey() || lastDate === getDateKey(1);

    completedSessions = Number(localStorage.getItem("completedSessions")) || 0;

    setText("sessionCount", completedSessions);
    setText("totalSessions", completedSessions);
    setText("dashboardSessions", counts[getDateKey()] || 0);
    setText("sessionsToday", counts[getDateKey()] || 0);
    setText("focusTime", formatTime(totals[getDateKey()] || 0));
    setText("focusToday", formatTime(totals[getDateKey()] || 0));
    setText("streak", streakAlive ? Number(localStorage.getItem("streak")) || 0 : 0);
    setText("weekTotal", formatTime(weekTotal));
    setText("dailyAverage", formatTime(weekTotal / 7));
    setText("allTimeFocus", formatTime(Number(localStorage.getItem("focusTime")) || 0));
    setText("bestDay", best ? toDate(best).toLocaleDateString(undefined, { weekday: "long" }) : "None yet");
    setText("bestDayDetail", best
        ? `${formatTime(totals[best])} on ${toDate(best).toLocaleDateString(undefined, { day: "numeric", month: "short" })}`
        : "Finish a focus session to start");

    drawChart(week);
}

function toDate(key) {
    return new Date(key + "T00:00:00");
}

function drawChart(week) {
    if (document.getElementById("statsView").hidden) return;
    if (typeof Chart === "undefined") {
        setText("chartMessage", "The chart couldn't load. Check your internet connection.");
        return;
    }

    // Two-line labels: day name, then focus time
    const labels = week.map(day => [
        toDate(day.key).toLocaleDateString(undefined, { weekday: "short" }),
        formatTime(day.seconds)
    ]);
    const minutes = week.map(day => Math.round(day.seconds / 60));

    if (weeklyChart) weeklyChart.destroy();
    weeklyChart = new Chart(document.getElementById("weeklyChart"), {
        type: "bar",
        data: { labels, datasets: [{ label: "Focus minutes", data: minutes, backgroundColor: "#8ea2ff", borderRadius: 8, maxBarThickness: 42 }] },
        options: {
            maintainAspectRatio: false,
            plugins: { legend: { display: false } },
            scales: {
                x: { grid: { display: false }, ticks: { color: "#c5cae0" } },
                y: { beginAtZero: true, suggestedMax: 60, grid: { color: "#ffffff14" }, ticks: { color: "#c5cae0", precision: 0 } }
            }
        }
    });
}

function showView(name) {
    ["timer", "stats"].forEach(view => {
        document.getElementById(view + "View").hidden = view !== name;
        document.getElementById(view + "Tab").classList.toggle("active", view === name);
    });
    renderStats();
}

renderStats();

// Refresh after midnight, or when another tab saves a session
document.addEventListener("visibilitychange", renderStats);
window.addEventListener("storage", renderStats);

// =========================
// BROWSER NOTIFICATIONS
// =========================

function requestNotificationPermission() {

    if (!("Notification" in window)) {
        console.log("This browser does not support notifications.");
        return;
    }

    if (Notification.permission === "default") {
        Notification.requestPermission();
    }
}

function showNotification(title, message) {

    if (!("Notification" in window)) {
        return;
    }

    if (Notification.permission === "granted") {

        new Notification(title, {
        body: message,
        silent: true
      });

    }
}
requestNotificationPermission();

// =========================
// START BACKGROUND VIDEO
// =========================

window.addEventListener("load", function () {

    const video =
        document.getElementById("backgroundVideo");

    if (video) {

        video.muted = true;

        video.play().catch(function(error) {
            console.log(
                "Video autoplay waiting for user interaction."
            );
        });
    }

});
// =========================
// INITIAL BACKGROUND VIDEO
// =========================

document.addEventListener("DOMContentLoaded", function () {

    const video =
        document.getElementById("backgroundVideo");

    if (!video) return;

    video.muted = true;

    video.load();
    document.addEventListener("click", function startInitialThemeSound() {

    const selector =
        document.getElementById("videoSelector");

    if (!selector || themeAudio) return;

    const selectedVideo =
        selector.value.toLowerCase();

    if (selectedVideo.includes("city")) {
        playThemeSound("City.wav");
    }
    else if (selectedVideo.includes("rain")) {
        playThemeSound("Raining.wav");
    }
    else if (selectedVideo.includes("nature")) {
        playThemeSound("Nature.wav");
    }
    else if (selectedVideo.includes("ocean")) {
        playThemeSound("OceanWaves.wav");
    }

}, { once: true });

    const startVideo = () => {
        video.play().catch(error => {
            console.log("Background video could not autoplay:", error);
        });
    };

    if (video.readyState >= 2) {
        startVideo();
    } else {
        video.addEventListener(
            "loadeddata",
            startVideo,
            { once: true }
        );
    }
});
