# Staff Timetable Viewer

A simple full-stack project. Click a staff member's name to display their weekly timetable.

## Requirements
- Node.js 18 or newer

## Run
1. Open this folder in VS Code.
2. Open a terminal in this folder.
3. Run `npm install`
4. Copy `.env.example` to `.env` (optional; default port is 5000).
5. Run `npm run dev`
6. Open http://localhost:5000

## Project structure
- `backend/server.js` - Express server and API
- `backend/data/staff.js` - sample staff and timetable data
- `frontend/index.html` - page structure
- `frontend/style.css` - styling
- `frontend/app.js` - loads staff and displays selected timetable

## Customize
Edit `backend/data/staff.js` to add staff members or change their periods. This starter version stores sample data in a JavaScript file; it does not require MongoDB.
