# About ClinicPro Lab Management System

## Project Overview
**ClinicPro** is a specialized laboratory information management system (LIMS) designed for small to medium-sized clinics and diagnostic centers. It focuses on security, speed, and a native desktop-like user experience while leveraging modern web technologies.

## Core Purpose
The primary goal of this project is to digitize clinical workflows—moving from paper-based records to a secure, searchable, and structured digital environment. It ensures that sensitive patient data and test results are only accessible to authorized personnel.

## System Architecture

### 1. Authentication Layer
The system uses **NextAuth.js** with a **Credentials Provider**. 
- **Security**: Passwords are never stored in plain text; they are hashed using the `bcryptjs` algorithm.
- **Middleware**: A global gatekeeper monitors every request. If an unauthenticated user tries to access `/dashboard` or `/patients`, they are instantly redirected to the `/login` page.

### 2. Data Management (JSON-Based)
Instead of a heavy SQL database, this project utilizes a **Flat-File JSON Database** architecture located in the `/data` directory.
- **Pros**: Zero-configuration, extremely fast for small-scale labs, and easy to back up.
- **Collections**:
    - `users.json`: Stores staff credentials and roles.
    - `patients.json`: Stores demographic information.
    - `tests.json`: Stores clinical results and history.

### 3. User Interface (UI) Design
The UI is built using **Tailwind CSS** following a "Desktop-First" clinical aesthetic:
- **Sidebar Navigation**: Persistent access to main modules (Dashboard, Patients, Reports).
- **Glassmorphism**: Modals and overlays use backdrop blurs for a premium feel.
- **Responsiveness**: While optimized for desktop use in a lab setting, the UI scales down for mobile check-ins.

## Key Modules

### 🔐 Auth Module
Handles secure login/logout. Includes a "Session Confirmation" modal to prevent accidental data loss during a logout.

### 📊 Dashboard
Provides a bird's-eye view of laboratory operations, including total patients today and pending test results.

### 👥 Patient Management
Allows staff to register new patients and view historical records. Each patient is assigned a unique ID for tracking.

### 📝 Reporting System
Generates professional diagnostic reports. Designed with a clean layout suitable for printing or exporting to PDF.

## Desktop Conversion (PWA)
One of the standout features is its ability to run as a **Progressive Web App (PWA)**. 
- It removes the browser UI (address bar, tabs).
- It allows the app to be pinned to the Windows Taskbar or macOS Dock.
- It provides a standalone window experience that feels like a native `.exe` or `.app` file.

## Future Roadmap
- **PDF Generation**: Direct export of clinical reports to PDF format.
- **Offline Sync**: Capability to save data locally when the internet is down and sync later.
- **Barcode Integration**: For tracking samples across the laboratory.
This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```
clinical-management-system/
│
├── app/                      # Next.js App Router
│   ├── layout.tsx
│   ├── page.tsx              # Dashboard
│   ├── patients/
│   │   ├── page.tsx
│   │   └── [id]/page.tsx
│   ├── reports/page.tsx
│   └── api/
│       ├── patients/route.ts
│       ├── tests/route.ts
│       ├── auth/route.ts
│       └── report/route.ts
│
├── components/
│   ├── Sidebar.tsx
│   ├── PatientForm.tsx
│   ├── TestForm.tsx
│   └── ReportView.tsx
│
├── lib/
│   ├── db.ts                 # JSON read/write
│   ├── queue.ts              # write locking
│   ├── auth.ts
│   ├── mail.ts
│   └── whatsapp.ts
│
├── data/
│   ├── patients.json
│   ├── tests.json
│   └── users.json
│
├── electron/
│   ├── main.js
│   └── preload.js
│
├── styles/
│   └── globals.css
│
├── tailwind.config.js
├── next.config.js
└── package.json
Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
