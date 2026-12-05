# UH Sugar Land Student Center Web App

A responsive student center site built with HTML, CSS, browser JavaScript, Node.js, and Express.

## Project structure

```text
project-folder/
├── frontend/
│   ├── index.html
│   ├── FAQ.html
│   ├── roombooking.html
│   ├── reference.html
│   ├── styles.css
│   └── script.js
├── backend/
│   └── app.js
├── package.json
└── README.md
```

## Run locally

Install Node.js, open a terminal in the project root, then run:

```bash
npm install
npm start
```

Open [http://localhost:8080](http://localhost:8080). The Express app serves the frontend and API together.

## Try the app

- Use the responsive navigation to visit Home, FAQs, Room booking, and References.
- Open the five FAQ questions with the keyboard or mouse.
- Submit a booking with a name, email, one of five rooms, date, and a start/end time at least 30 minutes apart. Try overlapping bookings for the same room to see the conflict response.
- GET `/api/rooms` lists rooms, GET `/api/bookings` lists current in-memory reservations, and POST `/api/bookings` validates and creates a reservation.

Bookings are stored in a JavaScript array in server memory. They disappear when the server restarts. The app is a classroom demonstration and is not connected to UH room scheduling. Remote image, video, and Google Fonts require an internet connection. See `frontend/reference.html` for citations and the AI prompts used.
