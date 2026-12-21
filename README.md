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

## Project structure
```text
QuickNotes-MERN/
├── client/
│   └── src/
│       ├── App.jsx
│       ├── main.jsx
│       └── style.css
└── server/
    ├── Note.js
    └── server.js
```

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

### 2. Configure MongoDB
Copy `server/.env.example` to `server/.env` and set your MongoDB URL:
```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/quicknotes
```
Make sure MongoDB is running before starting the backend.

### 3. Run the application
From the project root:
```bash
npm run dev
```
Open http://localhost:5173 in your browser. The backend runs at http://localhost:5000.

## API endpoints

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/notes` | Get all notes |
| POST | `/api/notes` | Add a note |
| PUT | `/api/notes/:id` | Edit a note |
| DELETE | `/api/notes/:id` | Delete a note |
| GET | `/api/health` | Check API status |

## Testing checklist
Manually test these actions:
1. Add a note with a title and description.
2. Refresh the browser and confirm the note remains.
3. Edit the note and save the changes.
4. Delete the note.
5. Try submitting an empty form and confirm validation appears.
6. Check the API health endpoint.

## Known limitations
- No login or user accounts.
- Notes are shared in one local database.
- No categories, reminders or file attachments.
- No automated integration tests are included.

## Screenshots
After running the application, add screenshots to a `screenshots/` folder and embed them here, for example:
`![QuickNotes dashboard](screenshots/dashboard.png)`

## AI development experience – Code0
The assignment requires using the Code0 VS Code extension. Use Code0 during development and document the activities you actually complete.

Suggested activities:
1. Ask Code0 to explain the React-to-Express-to-MongoDB data flow. Verify the explanation by reading the source files.
2. Ask Code0 to review the React add/edit form. Test the form manually.
3. Ask Code0 to review the Express CRUD APIs. Test each endpoint.
4. Ask Code0 to explain the Mongoose Note schema. Verify that notes are saved in MongoDB.
5. Ask Code0 to help debug an issue you encounter. Reproduce the issue and verify the fix.

For each activity, record the prompt, Code0 suggestion, your independent verification and the final outcome. Include screenshots of real Code0 usage if requested. Do not claim activities you did not perform.

## GitHub submission
Create a public GitHub repository named `quicknotes`, push this project, add real screenshots and complete the Code0 activity notes before submission.
