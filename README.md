# Technova

<div align="center">

### AI-powered digital growth and career branding studio

Responsive portfolio and services website for businesses, startups, and students.

[![Visit the live site](https://img.shields.io/badge/Visit-Live%20Site-5B4BDB?style=for-the-badge)](https://technova-growth.vercel.app)
[![React](https://img.shields.io/badge/React-19-149ECA?style=flat-square&logo=react&logoColor=white)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF?style=flat-square&logo=vite&logoColor=white)](https://vite.dev/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind%20CSS-4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)

</div>

## About

Technova brings two service tracks together in one digital studio:

- **For businesses:** website and landing-page development, brand identity, social media design, AI video production, and automation.
- **For students:** personal portfolio websites, resume building, LinkedIn optimization, mini projects, and final-year project guidance.

The site includes service and pricing sections, a filterable project portfolio, project details, FAQs, and a tailored inquiry experience.

## Highlights

- **Business and student pathways** with distinct services and packages.
- **Interactive portfolio** with category filters and project detail dialogs.
- **Inquiry form** with client-side validation, service-specific options, budget and timeline fields, contact preferences, and a mailto fallback.
- **Responsive design** for mobile, tablet, and desktop.
- **Vercel Web Analytics** integrated into the React app.

## Tech stack

| Area | Technology |
| --- | --- |
| UI | React 19, TypeScript |
| Build and development | Vite 8 |
| Styling | Tailwind CSS 4 with the Vite plugin |
| Icons | Lucide React |
| Local HTTP server | Express |
| Production hosting | Vercel |
| Inquiry delivery | FormSubmit.co |
| Site analytics | Vercel Web Analytics |

## Run locally

### Requirements

- Node.js `20.19+` or `22.12+`
- npm

### Setup

```bash
git clone https://github.com/Ujjawal7906/Technova.git
cd Technova
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000). The development server runs Express with Vite middleware.

## Available scripts

| Command | Description |
| --- | --- |
| `npm run dev` | Start the local Express and Vite development server. |
| `npm run build` | Create the Vite production build in `dist/`. |
| `npm run preview` | Preview the built frontend with Vite. |
| `npm run lint` | Run the TypeScript compiler without emitting files. |
| `npm start` | Start the Express server; it serves `dist/` when `NODE_ENV=production`. |

## Inquiries and configuration

The website's contact form currently submits from the browser to FormSubmit.co. The first submission to a new recipient may require confirming the activation email from FormSubmit. If submission fails, the form offers an email link as a fallback.

The repository also includes `POST /api/inquiries` handlers for Vercel (`api/inquiries.ts`) and the local Express server (`server.ts`). These handlers can forward inquiries through FormSubmit and accept the following optional environment variables:

| Variable | Purpose |
| --- | --- |
| `INQUIRY_EMAIL` | Recipient for inquiries sent through the API handlers. |
| `INQUIRY_FORM_ENDPOINT` | Override the FormSubmit endpoint used by the API handlers. |
| `APP_URL` | Fallback application origin for the local Express handler. |
| `PORT` | Local server port; defaults to `3000`. |

Set these variables in your shell or hosting provider's environment settings. Do not commit credentials or private configuration.

## Deploy to Vercel

The project is configured for Vercel with `npm run build` and `dist/` as the output directory. The `main` branch is connected to the Technova Vercel project, so pushing to `main` triggers a production deployment.

Web Analytics is already enabled for the Vercel project and the `<Analytics />` component is included in the app. Analytics data appears after visitors load the deployed site. If you deploy a fork, connect it to your own Vercel project and enable Web Analytics in that project's dashboard.

## Project structure

```text
.
├── api/
│   └── inquiries.ts          # Vercel inquiry endpoint
├── public/                   # Static public assets
├── src/
│   ├── assets/images/        # Portfolio images
│   ├── components/           # Pages, navigation, dialogs, and UI
│   ├── data/siteData.ts      # Services, projects, packages, and FAQs
│   ├── utils/submitInquiry.ts
│   ├── App.tsx               # App navigation and Vercel Analytics
│   └── main.tsx              # React entry point
├── server.ts                 # Local Express server and API
├── vercel.json               # Vercel build and routing configuration
└── vite.config.ts            # Vite, React, and Tailwind configuration
```

## Checks

```bash
npm run lint
npm run build
```

## License

No license file is currently included in this repository.
