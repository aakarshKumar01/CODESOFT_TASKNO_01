# Job Board (MERN Stack)

A simple job board where employers can post jobs and job seekers can search and apply.

## Stack
- **Frontend:** React (Vite), React Router, Axios
- **Backend:** Node.js, Express
- **Database:** MongoDB (Mongoose)
- **Auth:** JWT + bcrypt
- **File Upload:** Multer (resumes stored in `backend/uploads`)

## Features
- Home page with featured jobs
- Job listings with search (title/company/keyword + location)
- Job detail page
- Employer dashboard: post jobs, view/delete postings, view applicants
- Candidate dashboard: profile + application history with status
- Apply with resume upload (PDF/Word) + cover letter
- JWT-based login/register, role-based access (employer vs candidate)
- Responsive layout (mobile-friendly CSS grid)

Note on email notifications: the task mentions email notifications for
applications. This demo shows an in-app success message when you apply
(simpler, no email service needed). If you want real emails, add
`nodemailer` to `backend/routes/applicationRoutes.js` — see the comment
in that file marking where to hook it in.

## 1. Backend Setup

```bash
cd backend
npm install
cp .env.example .env
```

Edit `.env`:
```
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/job-board   # or your MongoDB Atlas URI
JWT_SECRET=some_long_random_string
```

Run it:
```bash
npm run dev      # requires nodemon, or use: npm start
```

The API runs at `http://localhost:5000`.

## 2. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

The app runs at `http://localhost:5173` and proxies `/api` and `/uploads`
requests to `http://localhost:5000` (see `vite.config.js`).

## 3. Try it out
1. Register as an **Employer**, post a job from the Employer Dashboard.
2. Register (in another browser/incognito) as a **Job Seeker**, browse jobs,
   and apply with a resume file.
3. Go back to the Employer Dashboard → "View Applicants" to see the
   candidate and download their resume.

## 4. Deploying (free hosting)

**Database:** Use [MongoDB Atlas](https://www.mongodb.com/atlas) free tier
and put the connection string in your backend's environment variables.

**Backend:** Deploy the `backend/` folder to Render, Railway, or a Heroku
app. Set `MONGO_URI` and `JWT_SECRET` as environment variables there.

**Frontend:** Deploy the `frontend/` folder to Netlify or Vercel.
- Build command: `npm run build`
- Publish directory: `dist`
- Set an environment variable or edit `src/api/axios.js` to point
  `baseURL` at your deployed backend URL (e.g. `https://your-api.onrender.com/api`)
  instead of `/api`, since Netlify won't proxy to your backend.

## Project Structure
```
job-board/
├── backend/
│   ├── config/db.js
│   ├── middleware/auth.js
│   ├── models/ (User, Job, Application)
│   ├── routes/ (auth, jobs, applications)
│   ├── uploads/          # resumes land here
│   └── server.js
└── frontend/
    └── src/
        ├── api/axios.js
        ├── context/AuthContext.jsx
        ├── components/ (Navbar, JobCard, SearchBar)
        └── pages/ (Home, JobListings, JobDetail, ApplyJob, Login, Register, EmployerDashboard, CandidateDashboard)
```
