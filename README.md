# SawaalBol — Voice-First Study Buddy for India

**Theme:** Inclusive Education  
**Built for:** Scaler × Wispr Flow "Build for Bharat" Hackathon (Round 2)

SawaalBol is a voice-first doubt solver and spoken English / interview practice app built for school (Classes 8–12) and college students in Tier-2 and Tier-3 towns across India. Students speak naturally in **Hinglish, Hindi, or English**—even when their hands are on a notebook or when using a linked smart speaker like Alexa at their desk—and get short, step-by-step spoken explanations back.

## Quick Start (Docker — One Command)

No `.env` file or secret API keys are required.

```bash
docker compose up --build
```

Then open **http://localhost:3000** in your browser.

## Run Locally Without Docker

Requires Node.js 18+:

```bash
node server.js
```

Open **http://localhost:3000**.

## Key Features
- **Voice-First Doubt Solver:** Speak in Hinglish, Hindi, or English using Web Speech API (`en-IN` / `hi-IN`) or test with built-in sample voice prompts.
- **Photo + Voice Step Focus:** Attach a textbook photo and ask about a specific step (e.g., *"Step 2 samjhao"*).
- **Noise & Misheard Input Recovery:** Editable transcript bar + polite noise fallback (*"Thoda shor tha, ek baar phir bolo"*).
- **Speak Practice Mode:** Practice mock interviews and spoken English out loud with instant filler-word checks, clarity tips, and audio playback.
- **Smart Devices (Alexa) Sync:** Simulated desk smart-speaker link that syncs voice doubts straight to your phone history.
- **Zero-Key Startup:** Runs immediately with its built-in bilingual tutor engine; optionally supports `OPENAI_API_KEY` / `GEMINI_API_KEY` if configured.
