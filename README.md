# Job Finder

A job portal built with the MERN stack for three kinds of users: candidates, recruiters and admins.

This repository is the website (React). The API is in [job_portal_server](https://github.com/NhShanto01/job_portal_server).

![Home page](docs/screenshots/home.png)

## Features

**Candidates**

- Search jobs by text, category, job type, location and minimum salary, with pages
- Recommended jobs based on the skills in the profile, and job alerts by category
- Apply with a PDF resume, or in one click with the saved profile details
- Follow each application on a timeline, with interview time and notifications
- Real-time chat with the recruiter
- Resume builder with several templates, saved jobs, profile page

**Recruiters**

- Overview with charts and the applications waiting for review
- Post, edit, close, reopen and delete jobs, each with a limit on applicants
- Review applicants, set a status or an interview time, download resumes
- Export the applicant list as CSV
- Real-time chat with applicants, public company page

**Admins**

- Overview with charts
- Approve new recruiters, handle reported jobs
- Manage users, jobs and blog posts

**Everyone:** dark mode, email verification, password reset, a slide-in menu on phones and tablets.

## Screenshots

| Job search | Application timeline |
|---|---|
| ![Job search with filters](docs/screenshots/jobs.png) | ![Application timeline](docs/screenshots/applications.png) |

| Chat | Applicants (recruiter) |
|---|---|
| ![Chat between candidate and recruiter](docs/screenshots/chat.png) | ![Applicant list](docs/screenshots/applicants.png) |

| Admin overview | Dark mode |
|---|---|
| ![Admin overview](docs/screenshots/admin.png) | ![Dark mode](docs/screenshots/dark.png) |

The screenshots show sample data.

## Built with

| Part | Tools |
|---|---|
| Website | React 19, Vite, Tailwind CSS, DaisyUI, React Router, TanStack Query |
| API | Node.js, Express 5, MongoDB |
| Sign in | Firebase Authentication, then an httpOnly JWT cookie |
| Real time | Socket.IO |
| Files | Local folder in development, Cloudinary when hosted |

## Run on your computer

You need Node.js 20 or newer, MongoDB, and a Firebase project with Email/Password and Google sign-in turned on.

1. Start the API as described in the [server readme](https://github.com/NhShanto01/job_portal_server#readme).
2. In this folder:

```bash
npm install
cp .env.example .env.local   # then fill in the Firebase values
npm run dev                  # http://localhost:5173
```

## Settings (`.env.local`)

| Name | Meaning |
|---|---|
| `VITE_API_URL` | Address of the API, `http://localhost:5000` in development |
| `VITE_apiKey`, `VITE_authDomain`, `VITE_projectId`, `VITE_storageBucket`, `VITE_messagingSenderId`, `VITE_appId` | Firebase web app settings |
| `VITE_CONTACT_EMAIL`, `VITE_CONTACT_PHONE`, `VITE_CONTACT_ADDRESS` | Shown on the Contact page; leave empty to hide |

## Scripts

| Command | Does |
|---|---|
| `npm run dev` | Development server |
| `npm run build` | Production build in `dist` |
| `npm run lint` | Code check |

## Hosting

See [docs/DEPLOY.md](docs/DEPLOY.md).
