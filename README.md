# QuickNotes – Simple Notes App

QuickNotes is a beginner-friendly MERN stack application. It allows users to create, view, edit and delete personal notes.

## Features
- Add a note with a title and description.
- View all saved notes.
- Edit existing notes.
- Delete notes.
- Save notes permanently in MongoDB.
- Basic input validation and error messages.
- Responsive layout.

## Technologies
- MongoDB – stores notes.
- Express.js – handles backend API requests.
- React.js – builds the user interface.
- Node.js – runs the backend server.
- Mongoose – connects Node.js to MongoDB.
- Vite – runs the React development server.

## Setup and installation

### Requirements
- Node.js 18+
- npm
- MongoDB local server or MongoDB Atlas account

### 1. Install packages
```bash
npm install
npm run install:all
```

### 2. Run the application
From the project root:
```bash
npm run dev
```

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Add a note |
| PUT | `/api/notes/:id` | Edit a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/health` | Check API status |

## limitations
- No login or user accounts.
- Notes are shared in one local database.
- No categories, reminders or file attachments.
- No automated integration tests are included.

## Screenshots
The following screenshots demonstrate the user interface and functionality of the QuickNotes application.

### 1. QuickNotes Dashboard
Displays the main application page with the form to create a new note.

![QuickNotes Dashboard](screenshots/Application-homepage.png)

### 2. Notes List
Displays the saved notes with their titles, descriptions and available actions.

![Notes List](screenshots/Notes-list.png)

### 3. Edit Note
Demonstrates how users can edit and update an existing note.

![Edit Note](screenshots/edit-note-functionality.png)

### 4. Input Validation
Demonstrates the validation message displayed when users submit invalid or empty input.

![Input Validation](screenshots/Input-validation-message.png)