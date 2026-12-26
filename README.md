# Mzakeraty AI — Smart Personal Tutor

An AI-powered learning app that helps students solve questions, understand lessons, generate exams, and plan their study — in Arabic (full RTL) and English.

Built with **Expo + React Native + TypeScript** on the frontend and an **Express** backend that streams AI responses from **OpenAI** (via Replit AI Integrations).

> **Web version (live):** An Arabic RTL web version that runs fully in the browser — step-by-step question solving, lesson explanations, auto-generated quizzes from a built-in question bank, flashcards, and a study-plan generator — is in [`web/`](web/index.html). Open it via GitHub Pages: https://mouza5616-sys.github.io/mzakeraty-ai/web/ (enable Pages once in repo Settings → Pages → Deploy from branch `main`, folder `/ (root)`). It works without API keys; users can optionally add their own OpenAI key in Settings (stored only in their browser) for real GPT solving. The original Expo app's previously published demo remains unavailable; run it locally using the instructions below.

---

## Features

- **Question Solver** — Ask by text or photo and watch the solution stream in real time (Server-Sent Events).
- **Lesson Explainer** — Pick a topic and difficulty level and get a detailed, streamed explanation.
- **Exam Generator** — AI-generated exams with multiple-choice and written questions, with auto-scoring.
- **Study Plan Generator** — A weekly study schedule generated around your goals.
- **Quick Revision** — Fast, streamed revision summaries before an exam.
- **Flashcards & Chat** — Review cards and a conversational AI tutor.
- **Arabic / English** — Full Arabic RTL support with an English LTR interface, switchable in the app.
- **Dark-first design** — Deep navy (`#0A0F1E`) with an electric cyan accent (`#06B6D4`), Poppins typography.
- **Local study stats** — Streak, solved-question count, and exam count tracked on device.
- **VIP paywall screen** — Premium subscription UI (see [Project status](#project-status)).

## Tech stack

| Layer | Technology |
|---|---|
| App | Expo 54, React Native 0.81, React 19, TypeScript |
| Navigation | Expo Router (file-based routing, tabs) |
| Server state | TanStack React Query |
| Local storage | AsyncStorage (auth, preferences, stats) |
| Backend | Express 5 + TypeScript, Helmet, rate limiting, Zod validation |
| AI | OpenAI API via Replit AI Integrations, streamed with SSE |
| Tooling | ESLint (Expo config), Drizzle ORM, patch-package |

## Getting started

### Prerequisites

- Node.js 18+
- npm
- An OpenAI API key (or a Replit environment with AI Integrations enabled)
- Expo Go on your phone, or an Android/iOS emulator, to run the app

### Install

```bash
npm install
```

### Environment variables

Create a `.env` file (or set these in your hosting environment). Never commit real keys.

```bash
AI_INTEGRATIONS_OPENAI_API_KEY=your_openai_api_key
AI_INTEGRATIONS_OPENAI_BASE_URL=https://api.openai.com/v1
SESSION_SECRET=your_session_secret
```

On Replit, the two `AI_INTEGRATIONS_*` variables are set automatically by the AI Integration.

### Run

Start the backend (port 5000):

```bash
npm run server:dev
```

Start the app in a second terminal:

```bash
npx expo start
```

Then scan the QR code with Expo Go, or press `a` / `i` / `w` for Android, iOS, or web.

### Other scripts

```bash
npm run lint          # Lint with Expo ESLint config
npm run server:build  # Bundle the server for production
npm run server:prod   # Run the production server
```

## API endpoints

| Endpoint | Description | Response |
|---|---|---|
| `POST /api/solve-question` | Solve a question (text/image) | SSE stream |
| `POST /api/explain-lesson` | Explain a lesson by topic and level | SSE stream |
| `POST /api/generate-exam` | Generate an exam | JSON |
| `POST /api/generate-study-plan` | Generate a weekly study plan | JSON |
| `POST /api/quick-revision` | Quick revision notes | SSE stream |

## Project structure

```
app/                  # Screens (Expo Router)
  _layout.tsx         # Root layout, fonts, providers
  auth.tsx            # Login / signup
  (tabs)/             # Home, exams, plans, profile
  solver.tsx          # Question solver
  lesson.tsx          # Lesson explainer
  exam.tsx            # Exam generator
  study-plan.tsx      # Study plan generator
  revision.tsx        # Quick revision
  paywall.tsx         # VIP subscription screen
server/               # Express backend
  index.ts            # Server entry point
  routes.ts           # API routes + OpenAI streaming
components/           # Reusable UI components
contexts/             # Auth and app (language) contexts
hooks/                # useStreamAI, useTheme, ...
constants/            # Colors and theme tokens
shared/               # Shared types and schemas
assets/               # Images and static assets
scripts/              # Build scripts
```

## Project status

Mzakeraty AI is a working full-stack prototype. The core learning features above are implemented end to end, with honest caveats:

- **Payments are not connected yet** — the VIP paywall is UI-only (structured to be RevenueCat-ready); no real purchases are processed.
- **Accounts are local** — sign-in is stored on device with AsyncStorage; there is no server-side account system yet. Supabase is present in the dependencies as the planned next step.
- **No database yet** — user data and study stats live on the device.
- Development paused in March 2026 and is being resumed; expect rough edges.

### Roadmap

- [ ] Real accounts and cloud sync (Supabase)
- [ ] Connect payments for the VIP tier
- [ ] Publish to Google Play / App Store
- [ ] More subjects and grade levels

## Author

**Moaz Mohamed** — Web developer & AI prompt engineer, Egypt.

- Portfolio: https://mouza5616-sys.github.io/portfolio/
- GitHub: https://github.com/mouza5616-sys
- LinkedIn: https://www.linkedin.com/in/moaz-mohamed-5770a9303

---

## بالعربي

**مذاكرتي AI** تطبيق تعليمي بالذكاء الاصطناعي يساعد الطلاب على حل الأسئلة بالنص والصورة، وشرح الدروس، وتوليد الامتحانات مع التصحيح التلقائي، وخطط مذاكرة أسبوعية، ومراجعة سريعة وفلاش كاردز وشات تعليمي — بالعربي (دعم RTL كامل) والإنجليزي.

مبني بـ Expo وReact Native وTypeScript في الواجهة، وسيرفر Express يبث ردود OpenAI مباشرة. التطبيق نموذج عملي شغال، لكن الدفع في نسخة VIP لسه واجهة فقط، والحسابات محلية على الجهاز ولم تُربط بسيرفر بعد.

ملحوظة: النسخة المنشورة سابقًا غير متاحة حاليًا، ويمكن تشغيل المشروع محليًا باتباع التعليمات أعلاه.
