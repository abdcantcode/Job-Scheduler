# Job Tracker

Keep track of the jobs you apply to and where each one stands.

**Stack:** MongoDB, Express, React (Vite), Node.

> There is no login. Run it locally and do not deploy it publicly as it is.

## Features
- Add, view and delete applications
- Change status: applied, waiting, interviewing, offer, rejected
- Filter by status with live counts
- Light and dark mode

## Setup
Requires Node 22.12+ and MongoDB (local or Atlas).

```bash
cd backend
# set MONGODB_URI in .env, or run `node ../setup.js` to copy it from a sibling Pollify folder
npm install
npm run dev           # http://localhost:8001
```

```bash
cd frontend
npm install
npm run dev           # http://localhost:5174
```

## API (base `/api/v1/jobs`)
| Method | Route | Body | Errors |
| --- | --- | --- | --- |
| POST | / | title, company, applicationLink, status, appliedDate, notes | 400 |
| GET | / | | |
| GET | /:id | | 400, 404 |
| PATCH | /:id | any of the fields above | 400, 404 |
| DELETE | /:id | | 400, 404 |

`title` and `company` are required. Unexpected failures return 500.

## Pages
| Path | Page |
| --- | --- |
| / | Add, list and filter jobs |
| /jobs/:id | One job: change status or delete |
