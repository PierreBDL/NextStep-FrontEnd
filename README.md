# NextStep — Front-End

Back-end: [NextStep-BackEnd](https://github.com/PierreBDL/NextStep-BackEnd)

Web interface for NextStep, a platform to centralize and track internship and work-study applications.

Built with **React 19**, **TypeScript**, **Vite** and **Tailwind CSS**.

## Requirements

- Node.js 20+
- The [back-end API](https://github.com/PierreBDL/NextStep-BackEnd) running (default `http://localhost:8000`)

## Installation

```bash
git clone https://github.com/PierreBDL/NextStep-FrontEnd.git
cd NextStep-FrontEnd

npm install
cp .env.example .env
```

## Running the project

```bash
npm run dev
```

- App: http://localhost:5173 (must match `FRONT_URL` in the back-end `.env`, for CORS)

## Environment variables

| Variable | Description |
|---|---|
| `VITE_API_URL` | Back-end API URL (default `http://localhost:8000`) |

## Authentication

- `/registration` calls `POST /auth/register`, then logs the user in automatically.
- `/login` calls `POST /auth/login` and stores the JWT in `localStorage`.
- Every request made through `src/services/api.ts` sends the token in the `Authorization` header.

## Project structure

```
src/
├── App.tsx               # routes
├── components/
│   ├── FormTemplate.tsx  # shared form (login / registration)
│   └── AuthSidePanel.tsx # left panel of the auth pages
├── interfaces/           # TypeScript types (form fields, API user)
├── pages/                # one component per page
└── services/
    ├── api.ts            # fetch wrapper + API error handling
    ├── auth.ts           # register / login / me calls
    └── session.ts        # token + user storage
```
