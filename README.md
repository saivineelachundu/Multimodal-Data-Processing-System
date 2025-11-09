# Gemini Chat (Multimodal Data Processing System)
---

## Project description

This repository is a frontend web application (Vite + React + TypeScript + Tailwind) that provides a simple chat UI to interact with the Google Gemini generative language API. It supports:

* Sending plain text prompts to Gemini and receiving streaming-style responses.
* Pasting YouTube links to fetch and summarize video details (client-side detection & summarization flow).
* Persisting chat history in the browser (localStorage).

The UI is split into modular React components (`ChatHeader`, `ChatInput`, `ChatMessage`, `LoadingMessage`) and a small service layer (`src/services/gemini.ts`) that contains the API calls.

---

## Table of contents

1. Features.
2. Tech stack.
3. Repository structure
4. Environment variables
5. Installation
6. Development / Running locally
7. Usage
8. Build & deployment
9. Security & notes
10. Contributing
11. License

---

## Features

* Minimal, responsive chat UI built with React and Tailwind.
* Send text prompts to Google Gemini and display model responses.
* YouTube URL detection: paste a YouTube link and the app extracts the video ID and requests a summarized description.
* Chat history persisted to `localStorage` (`gemini-chat-history` key) so messages survive page reloads.
* Clear chat button to reset conversation.
* Small and easy-to-extend codebase — great for learning or as a prototype for production UX.

---

## Tech stack

* Vite (dev tooling)
* React (UI)
* TypeScript (static types)
* Tailwind CSS (utility-first styling)
* Axios (HTTP requests)
* Framer Motion (simple animations)
* lucide-react (icons)

Key files that indicate the stack:

* `package.json`
* `vite.config.ts`
* `tailwind.config.js`

---

## Repository structure (high level)

```
/MULTIMODAL DATA PROCESSING SYSTEM
  ├─ index.html
  ├─ package.json
  ├─ .env.example
  ├─ src/
  │   ├─ main.tsx
  │   ├─ App.tsx
  │   ├─ index.css
  │   ├─ components/
  │   │   ├─ ChatHeader.tsx
  │   │   ├─ ChatInput.tsx
  │   │   ├─ ChatMessage.tsx
  │   │   └─ LoadingMessage.tsx
  │   ├─ hooks/
  │   │   └─ useChat.ts
  │   ├─ services/
  │   │   └─ gemini.ts
  │   └─ types/
  │       └─ chat.ts
  └─ vite.config.ts
```

---

## Environment variables

Create a `.env` file in the project root (do **not** commit secrets).

```
VITE_GEMINI_API_KEY=your_gemini_api_key_here
VITE_YOUTUBE_API_KEY=optional_youtube_api_key
```

* `VITE_GEMINI_API_KEY` — **required** for the app's `src/services/gemini.ts` to contact the Google Generative Language (Gemini) endpoint.
* `VITE_YOUTUBE_API_KEY` — optional if you plan to enrich YouTube-based prompts via the YouTube Data API; the repo includes detection of YouTube links but you may choose how to fetch metadata.

> Note: With Vite, environment variables prefixed with `VITE_` are exposed to client-side code. Keep this in mind for secrets.

---

## Installation

Prerequisites: Node.js (recommended v18+), npm or yarn.

1. Extract or clone the repository and `cd` into it:

```bash
cd MULTIMODAL DATA PROCESSING SYSTEM
```

2. Install dependencies:

```bash
npm install
# or
# yarn
```

3. Create `.env` from `.env.example` and add your keys.

---

## Development / Running locally

Start the dev server:

```bash
npm run dev
```

Open `http://localhost:5173` (or the address printed by Vite).

---

## Usage

* Type a message into the chat input and press Enter (or click send) to send a prompt to Gemini.
* Paste a YouTube link into the input; the app will detect the video ID and attempt to summarize / fetch details for it (see `src/services/gemini.ts`).
* Use the trash icon in the header to clear chat history.
* Chat history is saved to `localStorage` under the key `gemini-chat-history`.

---

## Build & deployment

To produce a production build:

```bash
npm run build
```

Then serve the `dist/` folder with any static host (Netlify, Vercel, GitHub Pages, Surge, or a simple Node static server). If your production deployment must keep your API key secret, do **not** call the Gemini API directly from the browser — instead configure a server-side proxy or serverless function which keeps the key secret.

---

## Security & notes

* **Exposed client keys:** This starter currently calls the Gemini endpoint client-side using an API key from `import.meta.env`. Exposing an API key to client-side code is unsafe for production. Recommended options:

  * Move API calls to a server (Express, serverless functions) and keep the API key on the server.
  * Add request validation and rate-limiting on the server proxy.
* **CORS & Google APIs:** Calling Google Generative Language endpoints from the browser may be blocked by CORS or may expose your key. Test locally, but for production use a backend.
* **YouTube:** The repo includes a regex-based YouTube detector. If you rely on the YouTube Data API to fetch titles/description, add and secure `VITE_YOUTUBE_API_KEY` or fetch metadata server-side.

---

## Contributing

Contributions are welcome. Suggested improvements:

* Move `src/services/gemini.ts` calls to a serverless endpoint.
* Add streaming response handling and better partial rendering for long replies.
* Add authentication and per-user chat persistence (instead of `localStorage`).

---

## License

This project template is provided as-is. Add a `LICENSE` file if you intend to open-source the code.

---

## Quick contacts / notes

* LocalStorage key used by the app: `gemini-chat-history`
* Main entry: `src/App.tsx` and `src/hooks/useChat.ts`

## Outputs

<img width="2538" height="1410" alt="Screenshot 2025-11-09 084759" src="https://github.com/user-attachments/assets/641528aa-bc73-4aba-932b-7f51288a865b" />
<img width="2498" height="1409" alt="Screenshot 2025-11-09 084952" src="https://github.com/user-attachments/assets/081c8d0b-7a1a-40f6-ac88-dde3c735e8a6" />
<img width="2501" height="1374" alt="Screenshot 2025-11-09 085044" src="https://github.com/user-attachments/assets/f3e3e222-590d-4298-9650-40ea4e57774d" />
<img width="2504" height="1370" alt="Screenshot 2025-11-09 085153" src="https://github.com/user-attachments/assets/e8a9e206-8f11-4172-b2f0-0e88a19bdbed" />







