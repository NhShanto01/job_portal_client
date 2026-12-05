# Hosting Job Finder

One setup that can be started for free:

| Part | Service |
|---|---|
| Database | MongoDB Atlas (free cluster) |
| Files | Cloudinary (free plan) |
| API | Render (web service) |
| Website | Vercel |

Prices and limits change, so check each service before you start. Push both repositories to GitHub first.

## 1. Database: MongoDB Atlas

1. Create a free cluster and a database user with a strong password.
2. Under Network Access allow `0.0.0.0/0` (free hosts have no fixed address).
3. Copy the connection string. This is `MONGO_URI`.

## 2. Files: Cloudinary

1. Create an account and copy the "API environment variable". It looks like
   `cloudinary://API_KEY:API_SECRET@CLOUD_NAME`. This is `CLOUDINARY_URL`.
2. Make two long random values (run twice):

```bash
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

One is `ACCESS_TOKEN_SECRET`, the other `FILE_SECRET`. Keep a private copy of `FILE_SECRET`:
without it stored resumes cannot be read.

## 3. API: Render

New → Web Service → the server repository. Build command `npm install`, start command `npm start`.
Do not host the API as serverless functions (the old `vercel.json` in the server repository):
real-time chat needs a server that keeps running.

| Variable | Value |
|---|---|
| `NODE_ENV` | `production` |
| `MONGO_URI` | from step 1 |
| `ACCESS_TOKEN_SECRET` | from step 2 |
| `FILE_SECRET` | from step 2 |
| `CLOUDINARY_URL` | from step 2 |
| `FIREBASE_PROJECT_ID` | your Firebase project id |
| `CLIENT_ORIGINS` | the website address from step 4, without a `/` at the end |
| `APP_URL` | the same website address |
| `TRUST_PROXY` | `1` |

Note the API address, such as `https://your-api.onrender.com`.

## 4. Website: Vercel

1. In the website repository add a file `vercel.json`, with your API address, then commit and push:

```json
{
  "rewrites": [
    { "source": "/api/:path*", "destination": "https://your-api.onrender.com/:path*" },
    { "source": "/(.*)", "destination": "/index.html" }
  ]
}
```

2. Import the repository in Vercel (framework: Vite).
3. Environment variables: `VITE_API_URL` = `/api`, plus the `VITE_...` Firebase values from `.env.local`.

The `/api` rewrite keeps the website and API on one address, so browsers do not block the login cookie.

## 5. Firebase

Authentication → Settings → Authorized domains → add the Vercel domain.

## 6. First data and admin

Register on the live site, then on your computer, in the server folder (PowerShell):

```powershell
$env:MONGO_URI = "your Atlas connection string"
npm run make-admin -- you@example.com
npm run seed -- recruiter@example.com   # only if you want sample jobs
Remove-Item Env:MONGO_URI
```

## Check after deploying

- Register, verify the email, sign in, reload the page and confirm you stay signed in
- Upload a profile photo and a resume, then download the resume
- Chat between a candidate and a recruiter in two browsers
- Open a page address directly, such as `/all-jobs`

## Good to know

- A free Render service sleeps after 15 minutes without traffic; the next visit takes about a minute.
- Free Render services block the usual email (SMTP) ports, so email notifications need a paid instance
  or an email service with a web API (needs a code change). Notifications inside the site still work.
- Real-time updates may fall back to long polling through the `/api` rewrite. Test the chat after deploying.
- If many visitors see "too many requests" together, the server is seeing the proxy's address: try `TRUST_PROXY=2`.
- Moving an existing local database online: copy it to Atlas, then run `npm run move-files` with
  `MONGO_URI`, `CLOUDINARY_URL` and `FILE_SECRET` set. Files that were already moved into the local
  `uploads` folder are not moved again, so upload those once more on the live site.
