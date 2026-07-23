# LinkedIn Profile Finder

A modern LinkedIn Profile Finder application that helps recruiters search, view, and manage candidate profiles using Smart Search and Advanced Search. The application features a responsive React frontend with a FastAPI backend that retrieves LinkedIn profile data through SerpAPI.

---

## Features

### Smart Search
- Search candidates using natural language.
- Example:
  - React Developer at Infosys in Hyderabad
  - Java Developer with AWS experience

### Advanced Search
Filter candidates by:
- Name
- Job Title
- Company
- Location
- Industry
- Skills

### Candidate Viewer
- Detailed profile view
- Professional summary
- Experience
- Skills
- Education
- Clickable LinkedIn profile URL

### Favorites
- Save favorite candidates
- Remove favorites
- Persistent storage using Local Storage

### Export Favorites
- Export favorite candidates to CSV

### Load More
- Loads additional candidate profiles incrementally

### Keyword Highlighting
- Highlights matched keywords in candidate information

### Dark Mode
- Toggle between Light and Dark themes

### Responsive Design
- Optimized for desktop and mobile devices

### Loading State
- Spinner displayed while searching

### Toast Notifications
- Displays notifications for:
  - Empty search
  - No profiles found
  - API errors

---

## Tech Stack

### Frontend
- React
- Vite
- CSS3

### Backend
- FastAPI
- Python

### API
- SerpAPI

---

## Project Structure

```
linkedin-profile-finder/
│
├── frontend/
│   ├── src/
│   │   ├── components/
│   │   ├── services/
│   │   ├── App.jsx
│   │   └── App.css
│   └── package.json
│
├── backend/
│   ├── main.py
│   ├── requirements.txt
│   └── api/
│
└── README.md
```

---

## Installation

### Clone the repository

```bash
git clone https://github.com/yourusername/linkedin-profile-finder.git
```

### Frontend

```bash
cd frontend
npm install
npm run dev
```

### Backend

```bash
cd backend
pip install -r requirements.txt
uvicorn main:app --reload
```

---

## Usage

1. Start the backend server.
2. Start the React frontend.
3. Open the application in your browser.
4. Search candidates using Smart Search or Advanced Search.
5. View detailed candidate information.
6. Save favorite candidates.
7. Export favorites as a CSV file.

---

## Screenshots

Add screenshots here before submitting.

Example:

- Home Page
- Smart Search
- Advanced Search
- Candidate Viewer
- Favorites
- Dark Mode

---

## Future Improvements

- Authentication
- Recruiter login
- Candidate comparison
- AI-powered candidate ranking
- Search history
- Pagination
- Advanced filtering options

---

## Author

Developed as part of a LinkedIn Profile Finder assignment using React, FastAPI, and SerpAPI.