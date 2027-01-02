# CareerPilot AI

CareerPilot AI is a full-stack web app that helps you prepare for a specific job. You paste a job description and upload your resume. The app compares the two, shows your skill gaps and generates interview questions with model answers and a day-by-day preparation plan.

<!-- Screenshot 1: landing page (top section with the animated demo) -->
![Landing page](screenshots/landing.png)

## Features

- Register, log in and log out with JWT stored in an HTTP-only cookie. Logged-out tokens are blacklisted.
- Upload a resume as a PDF (up to 5 MB). The text is extracted on the server.
- Generate an interview report from the job description, your resume and a short self description using the Gemini API.
- Each report contains a match score, skill gaps with severity (high, medium, low), technical and behavioral questions with the intention and a model answer, and a preparation roadmap.
- Every report is saved to your account and listed on the dashboard.
- The backend can also render a resume as a PDF with Puppeteer (`POST /api/interview/resume/pdf/:interviewReportId`).

## Screenshots

<!-- Screenshot 2: login or register page -->
<!-- Screenshot 3: dashboard with the form and recent reports -->
<!-- Screenshot 4: report page, technical questions tab with one question open -->
<!-- Screenshot 5: report page, roadmap tab with the match score and skill gaps on the right -->

| Login | Dashboard |
| --- | --- |
| ![Login](screenshots/login.png) | ![Dashboard](screenshots/dashboard.png) |

| Interview questions | Roadmap and skill gaps |
| --- | --- |
| ![Questions](screenshots/report-questions.png) | ![Roadmap](screenshots/report-roadmap.png) |

## Tech stack

| Part | Technology |
| --- | --- |
| Frontend | React, React Router, Axios, Sass, Vite |
| Backend | Node.js, Express 5 |
| Database | MongoDB with Mongoose |
| Auth | JSON Web Tokens, bcryptjs, cookie-parser |
| AI | Google Gemini API (`@google/genai`), Zod schemas for structured output |
| Files and PDF | Multer (memory storage), pdf-parse, Puppeteer |

## How it works

```
React app  ->  Express API  ->  JWT check  ->  PDF text extraction  ->  Gemini  ->  MongoDB
```

1. The user signs in. The server sets a JWT cookie.
2. The dashboard sends the job description, self description and resume PDF as `multipart/form-data`.
3. The server extracts the resume text, asks Gemini for a structured report and saves it.
4. The report page reads the saved report by its id.

## Getting started

### Prerequisites

- Node.js (an LTS version)
- MongoDB, either local or MongoDB Atlas
- A Google Gemini API key

### Backend

```bash
cd Backend
npm install
```

Create a `.env` file inside `Backend`:

```env
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=a_long_random_string
GOOGLE_GENAI_API_KEY=your_gemini_api_key
```

Then start the server:

```bash
npm run dev
```

The API runs on `http://localhost:3000`. Puppeteer downloads a Chromium build on the first `npm install`, so that step can take a while.

### Frontend

```bash
cd Frontend
npm install
npm run dev
```

The app runs on `http://localhost:5173`. The backend only accepts requests from this origin, so keep the frontend on port 5173.

## API

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| POST | `/api/auth/register` | No | Create an account |
| POST | `/api/auth/login` | No | Log in and set the cookie |
| GET | `/api/auth/logout` | No | Clear the cookie and blacklist the token |
| GET | `/api/auth/getData` | Yes | Current user |
| POST | `/api/interview/` | Yes | Generate a report (`jobDescription`, `selfDescription`, `resume` PDF) |
| GET | `/api/interview/` | Yes | List your reports |
| GET | `/api/interview/report/:interviewId` | Yes | Get one report |
| POST | `/api/interview/resume/pdf/:interviewReportId` | Yes | Generate a resume PDF for a report |

## Project structure

```
Sheriyans-Ai-Project/
├── Backend/
│   ├── server.js
│   └── src/
│       ├── app.js
│       ├── config/        # database connection
│       ├── controllers/   # auth and interview handlers
│       ├── middlewares/   # JWT auth, PDF upload
│       ├── models/        # user, blacklist token, interview report
│       ├── routes/
│       └── services/      # Gemini and Puppeteer logic
└── Frontend/
    └── src/
        ├── components/    # navbar and layout
        ├── features/
        │   ├── auth/      # login, register, dashboard, report page
        │   └── landing/   # landing page
        └── styles/
```

## Author

Tushar Kumar, B.Tech Computer Science and Engineering.
GitHub: [TusharKumar-786](https://github.com/TusharKumar-786)
