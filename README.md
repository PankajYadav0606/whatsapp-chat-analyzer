# WhatsApp Chat Analyzer

A full-stack web application that analyzes exported WhatsApp group chat data and provides insights into user activity over the last 7 days.

This project was built as a **timed 3-hour technical exercise**, focusing on clean architecture, usability, performance, and problem-solving rather than heavy frameworks.

---

## 🚀 Features

- Upload exported WhatsApp chat (`.txt`) file
- Analyze **last 7 days** of chat activity
- Display bar chart showing:
  - Number of **active users per day**
  - Number of **new users joined per day**
- List users who were **active for at least 4 days** in the last 7 days
- Clean, minimal UI with custom styling
- Robust error handling and validations

---

## Tech Stack

### Frontend
- React (ES6, Functional Components, Hooks)
- Axios (API communication)
- Chart.js + react-chartjs-2 (Data visualization)
- Custom CSS (No frameworks used)

### Backend
- Python
- Flask
- Flask-CORS

---

## Project Structure

whatsapp-chat-analyzer/
│
├── backend/
│ ├── app.py # Flask API
│ ├── parser.py # Chat parsing & business logic
│ ├── requirements.txt
│ └── venv/
│
├── frontend/
│ ├── src/
│ │ ├── assets/ # Logo
│ │ ├── components/ # React components
│ │ ├── styles/ # Custom CSS
│ │ ├── App.js
│ │ └── index.js
│ └── package.json
│
└── README.md

---

## 🧠 Architecture Overview

- **Backend**
  - Exposes a single REST API endpoint: `/analyze`
  - Separates request handling and parsing logic
  - Handles multiple WhatsApp date formats (`DD/MM/YY` and `MM/DD/YY`)
  - Returns structured JSON response

- **Frontend**
  - Component-based architecture
  - Stateless chart and list components
  - Centralized loading and error handling
  - Clean UX with feedback states

---

## API Endpoint

### `POST /analyze`

**Request**
- Content-Type: `multipart/form-data`
- Field name: `file`
- Value: WhatsApp exported `.txt` file

**Response**
```json
{
  "days": ["2021-03-30", "2021-03-31"],
  "activeCounts": [25, 32],
  "joinedCounts": [3, 1],
  "active4DaysUsers": ["User A", "User B"]
}


🛠 Setup Instructions
Backend Setup
cd backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python app.py
Backend runs on:

http://localhost:5000


Frontend Setup
cd frontend
npm install
npm start
Frontend runs on:

http://localhost:3000