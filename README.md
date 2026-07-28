# MailGen AI

AI-powered outreach assistant. Generates cold emails, subject lines, LinkedIn
connection messages, and follow-ups tuned to tone, length, industry, and the
person you're writing to — built on the MERN stack with Gemini.

## Features

- **Auth** — signup, OTP email verification, login (remember-me), forgot/reset
  password, JWT sessions, protected routes.
- **Generator** — tone, length, industry, creativity, and formality controls;
  regenerate, copy, and download a campaign.
- **History** — search, sort, filter (all / favorites / archived), favorite,
  archive, duplicate, delete, paginated.
- **Profile** — update name/password, light/dark mode, delete account.
- **Security** — Helmet, rate limiting (general + tightened on auth and AI
  generation), Mongo query sanitization, bcrypt password hashing, JWT
  expiration tied to remember-me.
- **Email delivery** — provider-abstracted (`server/services/EmailService.js`)
  with automatic retry and graceful failure; switching providers touches one
  file and one env var.

## Tech stack

**Frontend:** React 19, Vite, React Router, Axios, Tailwind CSS v4, Framer
Motion, React Hot Toast, Hero Icons.

**Backend:** Node.js, Express 5, MongoDB/Mongoose, JWT, Bcrypt, Google Gemini
(`@google/genai`), Helmet, express-rate-limit, express-mongo-sanitize.

## Project structure

```
client/
  src/
    components/   Layout, Sidebar, Navbar, AuthShell, FormField, ErrorPage…
    context/       AuthContext, ThemeContext
    hooks/         useTypewriter
    pages/         LandingPage, Login, Signup, VerifyOtp, ForgotPassword,
                    ResetPassword, DashBoard, History, Profile, NotFound…
    utils/         api.js (axios instance + interceptors)
server/
  controllers/     authController, aiController
  routes/          authRoutes, aiRoutes
  middleware/      authMiddleware
  models/          User, EmailHistory
  services/        EmailService.js (provider abstraction)
  utils/           emailService.js (back-compat wrapper), db.js
```

## Local setup

```bash
# Backend
cd server
cp .env.example .env   # fill in your values
npm install
npm run dev             # http://localhost:5000

# Frontend
cd client
cp .env.example .env    # set VITE_API_URL=http://localhost:5000
npm install
npm run dev              # http://localhost:5173
```

## Environment variables

See `server/.env.example` and `client/.env.example` for the full list. The
important ones:

| Variable | Where | Notes |
|---|---|---|
| `MONGO_URI` | server | MongoDB Atlas connection string |
| `JWT_SECRET` | server | Long random string |
| `GEMINI_API_KEY` | server | Google AI Studio key |
| `EMAIL_PROVIDER` | server | `brevo`, `resend`, or `console` (dev fallback) |
| `BREVO_USER` / `BREVO_PASS` | server | Only if `EMAIL_PROVIDER=brevo` |
| `RESEND_API_KEY` | server | Only if `EMAIL_PROVIDER=resend` |
| `CLIENT_URL` | server | Used for CORS and password-reset links |
| `VITE_API_URL` | client | Your deployed backend URL |

No `localhost` values should be present in production environment variables.

## Deployment (free tier)

- **Frontend → Vercel:** import the `client/` folder as the project root,
  framework preset "Vite", set `VITE_API_URL` in project env vars.
- **Backend → Render:** new Web Service from `server/`, build command
  `npm install`, start command `npm start`, set all server env vars above.
  Render free-tier services sleep when idle — the first request after
  inactivity will be slow to wake, which is expected.
- **Database → MongoDB Atlas:** free M0 cluster, allow access from anywhere
  (`0.0.0.0/0`) or Render's IP range, and use the SRV connection string.

Cookies aren't used for auth (JWT is sent via `Authorization: Bearer`), so
there's nothing to configure for cross-site cookie behavior.

## Docker

The existing Docker setup in the repository is unchanged by this pass — both
services still build and run the same way with `docker compose up`.

## What this pass covers vs. what's still open

Implemented in full: everything listed under Features above, plus a shared
design system (`client/src/index.css`), dark/light mode, animated hero and
loading states, and a rewritten landing page.

Not included in this pass (flagged rather than silently dropped): PDF/DOCX
export, spam-score/readability/grammar scoring, response-rate prediction,
analytics charts, keyboard-shortcut palette, and drag-and-drop attachments.
These are well-scoped follow-ups — the history and profile data models
already have room to support most of them (e.g. `tone` is stored per
campaign, so "most used tone" analytics is a straightforward aggregation
away).

## License

ISC — unchanged from the original repository.
