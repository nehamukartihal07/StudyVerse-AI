# StudyVerse — Student Productivity Platform

StudyVerse is a student productivity web application designed to help students organize their academic activities, manage study schedules, track progress, and improve productivity with the help of a local AI study assistant.

## Features

- **Dashboard:** View study statistics, tasks, progress, and study activity.
- **Subject Management:** Add, edit, and delete subjects and manage topics.
- **Task Management:** Create tasks, set deadlines and priorities, and track completion.
- **Study Schedule:** Organize study sessions with subject-wise scheduling.
- **Notes:** Create, edit, delete, and search study notes.
- **Analytics:** Monitor subject-wise progress, study hours, and weekly activity.
- **Settings:** Customize study goals and personal preferences.
- **AI Study Assistant:** Ask academic and programming questions using a locally running AI model.
- **Responsive Interface:** Designed for laptop and mobile screens.

## Technologies Used

### Frontend
- HTML5
- CSS3
- JavaScript
- Browser Local Storage

### Backend
- Python
- Flask
- Flask-CORS

### AI Integration
- Ollama
- Llama 3.2 (3B)

### Development Tools
- Visual Studio Code
- Git
- GitHub

## Project Structure

```text
StudyVerse/
│
├── index.html
├── auth.html
├── dashboard.html
├── subjects.html
├── tasks.html
├── schedule.html
├── notes.html
├── analytics.html
├── settings.html
├── ai-assistant.html
│
├── style.css
├── script.js
├── dashboard.js
├── subjects.js
├── tasks.js
├── schedule.js
├── notes.js
├── analytics.js
├── settings.js
├── ai-assistant.js
│
├── backend/
│   └── app.py
│
└── .gitignore
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/nehamukartihal07/StudyVerse-AI.git
```

### 2. Open the Project

Open the cloned `StudyVerse-AI` folder in Visual Studio Code.

### 3. Run the Frontend

Use the VS Code Live Server extension to open `index.html`.

### 4. Set Up the Python Backend

Open a terminal in the project directory:

```bash
cd backend
```

Create a virtual environment:

```bash
python -m venv .venv
```

Activate it in Windows PowerShell:

```powershell
.\.venv\Scripts\Activate.ps1
```

Install the dependencies:

```bash
pip install flask flask-cors
```

### 5. Set Up the Local AI Model

Install Ollama, then download the model:

```bash
ollama pull llama3.2:3b
```

Make sure Ollama is running.

### 6. Start the Backend

From the `backend` directory, run:

```bash
python app.py
```

The Flask backend will run at:

```text
http://127.0.0.1:5000
```

Keep the backend terminal running while using the AI assistant.

## Important Notes

- StudyVerse currently stores application data in browser Local Storage. Data is local to the browser and is not automatically synchronized across devices.
- The current login and signup interface is a demonstration and does not implement real user authentication.
- The AI assistant uses a locally running Ollama model. Ollama and the model must be installed on the computer running the application.
- The AI assistant communicates with the local Flask backend.

## Future Improvements

- Secure user authentication and account management.
- Cloud database integration and cross-device synchronization.
- Improved study recommendations.
- Additional productivity and analytics features.
- Deployment for online access.

## Author

Developed as a student project to explore frontend development, Python backend integration, productivity tools, and local AI integration.

**StudyVerse — Plan Better. Study Smarter. Achieve More.**