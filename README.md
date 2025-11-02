# Sora2 Script-to-Video Agent

Production-ready Next.js experience that turns long-form narrative scripts into cinematic video plans using an autonomous Sora2-style pipeline. The app analyses story beats, crafts shot-level prompts, simulates Sora2 renders, assembles a master timeline, and exposes final delivery formats in one orchestrated workspace.

## ✨ Highlights
- **Agentic pipeline**: sequential stages for analysis, storyboard composition, rendering, assembly, and delivery with live progress telemetry.
- **Prompt intelligence**: dynamic Sora2 visual prompts and voiceover direction per scene beat.
- **Render gallery**: simulated Sora2 shot previews with metadata, durations, and status pills.
- **Timeline orchestration**: synthesized assembly track showing in/out points and associated assets.
- **Multi-format delivery**: export targets (horizontal, vertical, square) with completion tracking.
- **Tailwind-infused UI**: cinematic glassmorphism layout ready for Vercel deployment.

## 🚀 Quickstart
```bash
npm install
npm run dev
```
Visit `http://localhost:3000` to launch the agent workspace. Run `npm run build` before deploying to Vercel for a production build.

## 🛠️ Tech Stack
- Next.js 14 (App Router, TypeScript)
- React 18 client components
- Tailwind CSS 3
- Zod for request validation

## 🔐 Environment
Set `SORA2_API_KEY` when wiring this UI into a real Sora2 deployment. The current build ships with an in-memory job simulator that emulates multi-stage progress and asset delivery.

## 📦 Scripts
- `npm run dev` – start local development server
- `npm run build` – create production build (runs type-check + lint)
- `npm run start` – run the compiled build
- `npm run lint` – lint the project with ESLint

## 📁 Project Structure
```
app/              # Next.js App Router pages & API routes
components/       # Client-side React components
lib/              # Sora2 orchestration logic & type definitions
data/             # Sample render assets used by the simulator
public/           # Static assets placeholder
```

## 📄 License
MIT – use, remix, and extend for your own Sora2 video pipelines.
