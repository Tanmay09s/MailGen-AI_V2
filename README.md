<div align="center">

# 🚀 MailGen AI

### AI-powered outreach assistant that generates cold emails, subject lines, LinkedIn connection requests, and follow-up emails using Google Gemini AI.

<br/>

![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)
![Node.js](https://img.shields.io/badge/Node.js-20.x-339933?style=for-the-badge&logo=node.js&logoColor=white)
![Express](https://img.shields.io/badge/Express-5-000000?style=for-the-badge&logo=express&logoColor=white)
![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=for-the-badge&logo=mongodb&logoColor=white)
![Gemini AI](https://img.shields.io/badge/Google_Gemini-AI-8E75B2?style=for-the-badge&logo=googlegemini&logoColor=white)
![JWT](https://img.shields.io/badge/JWT-Auth-000000?style=for-the-badge&logo=jsonwebtokens&logoColor=white)
![TailwindCSS](https://img.shields.io/badge/TailwindCSS-v4-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-Build-646CFF?style=for-the-badge&logo=vite&logoColor=white)
![License](https://img.shields.io/badge/License-ISC-blue?style=for-the-badge)
![Stars](https://img.shields.io/github/stars/Tanmay09s/mailgen-ai?style=for-the-badge&color=yellow)
![Forks](https://img.shields.io/github/forks/Tanmay09s/mailgen-ai?style=for-the-badge&color=orange)

<br/>

<img src="images/banner.png" alt="MailGen AI Banner" width="100%"/>

</div>

<br/>

> **MailGen AI** is a full-stack SaaS platform that helps founders, sales reps, job seekers, and recruiters craft high-converting outreach messages in seconds. Powered by Google Gemini, it generates cold emails, subject lines, LinkedIn connection requests, and follow-ups — all tuned to your desired tone, industry, length, creativity, and formality — then lets you manage everything through a searchable, favoritable history dashboard.

<br/>

---

## 📖 Project Overview

MailGen AI takes the guesswork out of outreach. Instead of staring at a blank compose window, describe your goal and let AI do the heavy lifting. The platform generates:

| Content Type | Description |
|---|---|
| ✉️ **Cold Emails** | Personalized outreach emails for sales, networking, or job hunting |
| 🔁 **Follow-up Emails** | Context-aware follow-ups that nudge without being pushy |
| 🔗 **LinkedIn Connection Messages** | Concise, high-acceptance-rate connection requests |
| 🏷️ **Subject Lines** | Attention-grabbing subject lines optimized for open rates |

Before generating, users can fine-tune the output with full control over:

- 🎭 **Tone** — Professional, Friendly, Persuasive, Casual
- 📏 **Length** — Short, Medium, Long
- 🏭 **Industry** — Tailor language to the recipient's domain
- 🎨 **Creativity** — Adjust how conventional vs. original the copy is
- 🎩 **Formality** — Dial formality up or down to match context

<br/>

---

## 🌐 Live Demo

| Resource | Link |
|---|---|
| 🖥️ **Frontend** | [https://mailgen-ai.vercel.app](#) |
| ⚙️ **Backend API** | [https://mailgen-ai-api.onrender.com](#) |
| 📦 **GitHub Repository** | [https://github.com/Tanmay09s/mailgen-ai](#) |

<br/>

---

## 📸 Screenshots

<table>
<tr>
<td width="50%">

### 🏠 Landing Page
<img src="images/landing-page.png" alt="Landing Page" width="100%"/>

Clean, editorial-style hero section — *"Outreach that reads like you wrote it"* — with a live draft preview card and a three-pillar breakdown of what MailGen AI writes.

</td>
<td width="50%">

### ✍️ Signup Page
<img src="images/signup-page.png" alt="Signup Page" width="100%"/>

Free-forever account creation with full name, email, phone number, and password — phone number is captured here to support SMS OTP delivery.

</td>
</tr>
<tr>
<td width="50%">

### 🔐 Login Page
<img src="images/login-page.png" alt="Login Page" width="100%"/>

Secure JWT authentication with **Remember Me** and **Forgot password** support in a minimal, distraction-free form.

</td>
<td width="50%">

### 🔢 OTP Verification
<img src="images/otp-page.png" alt="OTP Verification" width="100%"/>

6-digit code verification screen with a 10-minute expiry window and a resend option if the code doesn't arrive.

</td>
</tr>
<tr>
<td width="50%">

### 📊 AI Dashboard
<img src="images/dashboard.png" alt="Dashboard" width="100%"/>

Main workspace: describe the ask, tune **Tone**, **Length**, **Industry**, **Creativity**, and **Formality**, then generate a subject line and full email in one click.

</td>
<td width="50%">

### 🗂️ History
<img src="images/history-page.png" alt="History Page" width="100%"/>

Searchable, filterable campaign history (All / Favorites / Archived) with the full generated content preserved alongside the original prompt.

</td>
</tr>
<tr>
<td width="50%">

### 👤 Profile & Settings
<img src="images/profile-page.png" alt="Profile Page" width="100%"/>

Manage name, email, and password, switch between Light/Dark appearance, and a guarded **Danger Zone** for account deletion.

</td>
<td width="50%" valign="middle">

<div align="center">

*More screens coming soon —*
*PDF export, analytics dashboard, and spam-score preview.*

</div>

</td>
</tr>
</table>

<br/>

---

## ✨ Features

<details open>
<summary><b>🔐 Authentication</b></summary>

| Feature | Status |
|---|---|
| Signup | ✅ |
| OTP Verification | ✅ |
| Login | ✅ |
| Remember Me | ✅ |
| Forgot Password | ✅ |
| Reset Password | ✅ |
| JWT Authentication | ✅ |
| Protected Routes | ✅ |

</details>

<details open>
<summary><b>🤖 AI Email Generator</b></summary>

| Feature | Status |
|---|---|
| Cold Email Generation | ✅ |
| Subject Line Generator | ✅ |
| LinkedIn Messages | ✅ |
| Follow-up Generator | ✅ |
| Tone Selection | ✅ |
| Industry Selection | ✅ |
| Length Selection | ✅ |
| Creativity Control | ✅ |
| Formality Control | ✅ |
| Regenerate | ✅ |
| Copy to Clipboard | ✅ |
| Download | ✅ |

</details>

<details open>
<summary><b>🗂️ History Management</b></summary>

| Feature | Status |
|---|---|
| Search | ✅ |
| Sort | ✅ |
| Pagination | ✅ |
| Favorites | ✅ |
| Archive | ✅ |
| Duplicate | ✅ |
| Delete | ✅ |

</details>

<details open>
<summary><b>👤 User Profile</b></summary>

| Feature | Status |
|---|---|
| Change Name | ✅ |
| Change Password | ✅ |
| Dark Mode | ✅ |
| Delete Account | ✅ |

</details>

<details open>
<summary><b>🛡️ Security & UX</b></summary>

| Feature | Status |
|---|---|
| Helmet | ✅ |
| Rate Limiter | ✅ |
| Mongo Sanitization | ✅ |
| Password Hashing | ✅ |
| JWT Expiration | ✅ |
| Responsive Design | ✅ |
| Framer Motion Animations | ✅ |
| Toast Notifications | ✅ |

</details>

<br/>

---

## 🛠️ Tech Stack

<table>
<tr>
<td valign="top" width="50%">

### Frontend

| Technology | Purpose |
|---|---|
| React 19 | UI library |
| Vite | Build tool |
| React Router | Client-side routing |
| Axios | HTTP client |
| TailwindCSS v4 | Styling |
| Framer Motion | Animations |
| Hero Icons | Icon set |
| React Hot Toast | Notifications |

</td>
<td valign="top" width="50%">

### Backend

| Technology | Purpose |
|---|---|
| Node.js | Runtime |
| Express 5 | Web framework |
| MongoDB | Database |
| Mongoose | ODM |
| JWT | Authentication |
| bcrypt | Password hashing |
| Google Gemini API | AI generation |
| Helmet | Security headers |
| Express Rate Limit | Rate limiting |
| Express Mongo Sanitize | NoSQL injection protection |
| Nodemailer | Email/OTP delivery |

</td>
</tr>
</table>

<br/>

---

## 📁 Project Structure

```
mailgen-ai/
├── client/
│   ├── public/
│   ├── src/
│   │   ├── assets/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── utils/
│   │   ├── App.jsx
│   │   └── main.jsx
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
│
├── server/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── services/
│   ├── utils/
│   ├── server.js
│   └── package.json
│
├── images/
│   ├── banner.png
│   ├── landing-page.png
│   ├── signup-page.png
│   ├── login-page.png
│   ├── otp-page.png
│   ├── dashboard.png
│   ├── history-page.png
│   └── profile-page.png
│
├── .env.example
├── .gitignore
├── LICENSE
└── README.md
```

<br/>

---

## ⚙️ How It Works

```
  User Signup
      ↓
  OTP Verification
      ↓
      Login
      ↓
    Dashboard
      ↓
AI Prompt Generation
      ↓
   Gemini API
      ↓
 Generated Email
      ↓
  History Saved
```

<br/>

---

## 🚀 Installation

### 1️⃣ Clone the repository

```bash
git clone https://github.com/Tanmay09s/mailgen-ai.git
cd mailgen-ai
```

### 2️⃣ Backend Setup

```bash
cd server
npm install
cp .env.example .env   # fill in your environment variables
npm run dev
```

### 3️⃣ Frontend Setup

```bash
cd client
npm install
cp .env.example .env   # fill in VITE_API_URL
npm run dev
```

The app should now be running at `http://localhost:5173` 🎉

<br/>

---

## 🔑 Environment Variables

### Server (`server/.env`)

| Variable | Description |
|---|---|
| `MONGO_URI` | MongoDB Atlas connection string |
| `JWT_SECRET` | Secret key for signing JWTs |
| `GEMINI_API_KEY` | Google Gemini API key |
| `EMAIL_PROVIDER` | `brevo` \| `resend` \| `console` |
| `BREVO_API_KEY` | Brevo API key (if using Brevo) |
| `BREVO_SENDER_EMAIL` | Verified sender email for Brevo |
| `RESEND_API_KEY` | Resend API key (if using Resend) |
| `CLIENT_URL` | Deployed frontend URL (for CORS & email links) |

### Client (`client/.env`)

| Variable | Description |
|---|---|
| `VITE_API_URL` | Deployed backend API base URL |

<br/>

---

## ☁️ Deployment

| Layer | Platform |
|---|---|
| Frontend | [Vercel](https://vercel.com) |
| Backend | [Render](https://render.com) |
| Database | [MongoDB Atlas](https://www.mongodb.com/atlas) |

> ⏳ **Note:** The backend is hosted on Render's free tier, which spins down after periods of inactivity. The first request after idle time may take **30–60 seconds** to respond while the server wakes up.

<br/>

---

## ⚠️ Important Note

> ### ⚠️ Email Verification Notice
>
> This project currently uses **Nodemailer** for OTP verification. Free email providers may occasionally **block or delay OTP emails** after deployment due to sending limits or spam filtering.
>
> To allow **reviewers and recruiters** to explore the project without running into email delivery issues, you can use the following demo credentials:
>
> | Field | Value |
> |---|---|
> | **Email** | `tanmayshahapure@gmail.com` |
> | **Password** | `123456` |
>
> 🔒 *These credentials are provided strictly for demonstration purposes only.*

<br/>

---

## 🔒 Security

MailGen AI takes security seriously with multiple layers of protection:

- 🛡️ **Helmet** — Secure HTTP headers
- 🚦 **Rate Limiter** — Prevents brute-force and abuse
- 🧹 **Mongo Sanitization** — Protects against NoSQL injection
- 🔑 **JWT** — Stateless, secure authentication
- 🔐 **Password Hashing** — bcrypt-hashed credentials
- 🚧 **Protected Routes** — Middleware-guarded endpoints

<br/>

---

## 🔮 Future Improvements

- [ ] 📄 PDF Export
- [ ] 📝 DOCX Export
- [ ] ✅ Grammar Score
- [ ] 🚫 Spam Detection
- [ ] 📊 Analytics Dashboard
- [ ] 🔮 Response Prediction
- [ ] ⌨️ Keyboard Shortcuts
- [ ] 📎 Attachments

<br/>

---

## 🤝 Contributing

Contributions are welcome and appreciated! To contribute:

1. **Fork** the repository
2. **Create** your feature branch (`git checkout -b feature/amazing-feature`)
3. **Commit** your changes (`git commit -m 'Add some amazing feature'`)
4. **Push** to the branch (`git push origin feature/amazing-feature`)
5. **Open** a Pull Request

Please make sure to update tests and documentation as appropriate.

<br/>

---

## 📄 License

This project is licensed under the **ISC License**.

<br/>

---

## 👨‍💻 Author

**Tanmay Shahapure**

- GitHub: [@Tanmay09s](https://github.com/Tanmay09s)
- LinkedIn: [linkedin.com/in/your-profile](#)
- Portfolio: [your-portfolio-url.com](#)

<br/>

---

<div align="center">

### ⭐ If you found this project useful, don't forget to Star the repository!

</div>
