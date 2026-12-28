# 🎯 Focus State – Focus & Productivity Workspace

**Find your focus. Build your momentum. Make every session count.**

Focus State is a modern, immersive productivity workspace designed to help students, developers, professionals, and anyone working on a computer stay focused, manage their time effectively, and improve daily productivity.

It combines a customizable Pomodoro timer, immersive background environments, ambient sounds, task tracking, and productivity statistics in one workspace.

---

## ✨ Overview

Staying focused in a world full of distractions can be challenging. Focus State was created to make focused work sessions more engaging, organised, and productive.

The application follows the Pomodoro Technique, allowing users to divide their work into focused sessions separated by short and long breaks.

With its modern interface and immersive environments, users can create a comfortable working atmosphere while tracking their productivity over time.

---

## 🚀 Features

### ⏱️ 1. Customizable Pomodoro Timer
- Dedicated Focus, Short Break, and Long Break modes.
- Start, pause, and reset timer functionality.
- Automatic detection of completed sessions.
- Automatic transition between focus sessions and breaks.
- Customizable focus and break durations.

### 🌧️ 2. Immersive Background Environments

Choose from different atmospheric backgrounds to create your preferred working environment.

- 🌃 City
- 🌧️ Rain
- 🌳 Nature
- 🌊 Ocean

Each environment features a corresponding background video and ambient sound to create an immersive working atmosphere.

### 🔊 3. Ambient Sound Controls
- Background sounds corresponding to the selected environment.
- Adjustable volume controls.
- Mute and unmute functionality.
- Looping ambient audio during work sessions.

### 📊 4. Productivity Statistics Dashboard

Monitor your productivity and understand how effectively you use your time.

The dashboard includes:
- Total focus time today.
- Number of completed sessions today.
- Total focus time over the last seven days.
- Daily average focus time.
- Most productive day.
- Overall completed sessions.
- Weekly productivity visualization.

### 📌 5. Task Tracking
- Add a task or activity you want to focus on.
- Save your current task using browser localStorage.
- Keep your task available after refreshing the page.

### 🔔 6. Browser Notifications
- Notifications when a focus session is completed.
- Notifications when a break ends.
- Stay informed without constantly checking the timer.

### 🔥 7. Daily Productivity Streak

Track consecutive days of completing focus sessions and build a consistent productivity habit.

### ⚙️ 8. Customization and Settings
- Adjust Pomodoro duration.
- Customize short and long breaks.
- Change background environments.
- Control ambient sound volume.
- Adjust background darkness for better visibility.

---

## 🛠️ Technologies Used

Focus State is built using front-end web technologies.

| Technology | Purpose |
|---|---|
| HTML5 | Structure and content of the website |
| CSS3 | Styling, layouts, animations and responsive design |
| JavaScript | Timer functionality, interactions and productivity calculations |
| Chart.js | Visual representation of productivity statistics |
| Browser localStorage | Saving tasks, sessions and productivity data |
| Browser Notification API | Displaying timer completion notifications |

**No backend or database is required.** The application uses browser localStorage to retain supported user data locally.

---

## 📂 Project Structure

```text
Focus-State/
│
├── index.html
│
├── style.css
│
├── script.js
│
├── videos/
│   ├── City.mp4
│   ├── Rain.mp4
│   ├── Nature.mp4
│   └── Ocean.mp4
│
├── Sounds/
│   ├── City.wav
│   ├── Raining.wav
│   ├── Nature.wav
│   ├── OceanWaves.wav
│   ├── SessionComplete.wav
│   └── break.wav
│
└── README.md
```

*The asset filenames above are illustrative. Use the actual filenames and folder names from your project.*

---

## 💻 Getting Started

Follow these steps to run Focus State locally.

### Prerequisites
- A modern web browser such as Google Chrome, Microsoft Edge, or Firefox.
- Visual Studio Code (recommended).
- Live Server extension for VS Code.

### Installation

**1. Clone the repository**

```bash
git clone YOUR_GITHUB_REPOSITORY_URL
```

**2. Open the project folder**

```bash
cd Focus-State
```

**3. Open the project in Visual Studio Code**

```bash
code .
```

**4. Run the application**

- Open `index.html` in VS Code.
- Right-click inside the file.
- Select **Open with Live Server**.
- The application will open in your default browser.

You can now start using Focus State!

---

## ⚙️ How It Works

1. Select your preferred timer mode.
2. Set your desired focus and break durations.
3. Choose a background environment.
4. Adjust the ambient sound volume.
5. Enter the task you want to work on.
6. Start your focus session.
7. Take breaks when the timer completes.
8. Visit the Statistics Dashboard to review your productivity.

Supported productivity data is stored in the browser using localStorage, allowing it to persist across page refreshes and browser restarts.

---

## 🎯 Project Purpose

The primary goal of Focus State is to create a simple yet effective productivity environment that encourages consistency, concentration, and better time management.

This project was also developed as a practical learning experience to strengthen my understanding of:

- Front-end web development.
- JavaScript programming and DOM manipulation.
- Working with browser APIs.
- Managing data using localStorage.
- Integrating third-party JavaScript libraries.
- Designing interactive and responsive user interfaces.

---

## 🔮 Future Improvements

Possible enhancements for future versions include:

- Daily motivational quotes.
- More background environments and ambient sounds.
- Exporting productivity statistics.
- Improved productivity analytics.
- Additional customization options.

---

## 👨‍💻 Author

Developed as a personal web development project to explore front-end development and build a practical productivity application.

---

⭐ If you find Focus State useful, consider giving this repository a star!

**Find your focus. Stay consistent. Enter your Focus State. 🎯**
