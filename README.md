# RESUME STUDIO — 100% Free Professional Resume & CV Builder

Resume Studio is a full-stack, privacy-first, genuinely free resume and CV builder built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Supabase (PostgreSQL + Google OAuth + Row-Level Security)**.

## Core Highlights

- **100% Free Forever**: Zero paywalls, zero subscriptions, zero credit cards, zero watermarks, and unlimited downloads.
- **216 Genuinely Distinct Templates**: Powered by a 14-architecture reusable template engine spanning all 15 categories (*Modern professional, Minimalist, Corporate, Executive, ATS-friendly, Creative, Academic, Engineering and technology, Fresher and student, Experienced professional, Internship, International, Traditional, Two-column, Single-column*).
- **Guided 12-Step Onboarding Questionnaire**: Beginner-friendly prompts, clickable starter examples, tooltips, autosave, progress tracking, and skippable optional sections.
- **Live Split-Screen Resume Editor**: Real-time A4 & US Letter paginated preview, drag-and-drop section ordering, section visibility toggles, custom sections, font/color/spacing customization, instant template switching across all 216 designs without data loss, and `Ctrl+Z` / `Ctrl+Y` undo/redo.
- **Ethical Optional AI Resume Assistant**: Works locally out-of-the-box without requiring any paid API key (and optionally connects to Gemini when `GEMINI_API_KEY` is configured). Never fabricates employers, degrees, or metrics.
- **Unlimited Free PDF, Print Vector PDF & Word (`.docx`) Export**: High-DPI block-aware multi-page PDF export, dedicated `@media print` vector PDF output, and editable `.docx` export.
- **Privacy & Security**: Guest mode works immediately in the browser; Google OAuth via Supabase enables secure cloud sync backed by strict PostgreSQL Row-Level Security (RLS) and self-service account & data deletion.

## Getting Started

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables (Optional for local Guest/Workspace mode, required for live Google OAuth Cloud Sync)**:
   Copy `.env.example` to `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
   - Run `supabase/migrations/001_resume_studio_schema.sql` in your Supabase SQL Editor.
   - Enable Google OAuth in Supabase (`Authentication -> Providers -> Google`) and add `http://localhost:3000/auth/callback` to Redirect URLs.

3. **Start the development server**:
   ```bash
   npm run dev
   ```
   Open `http://localhost:3000`.
