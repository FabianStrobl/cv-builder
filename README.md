# cv-builder

A web app for making CVs (resumes). Choose a language, fill in your details, pick one of 10 color designs and print or save your CV as a PDF.

## Features

- **Start screen with language selection** – English or Deutsch; the whole UI switches language.
- **Edit tab** – personal details, profile summary and CV sections such as *Schulwerdegang / Education*, *Berufserfahrung*, *Kenntnisse und Fähigkeiten*, *Sprachen*, *Zertifikate*, *Projekte*, *Engagement*, *Hobbys und Interessen* and *Auszeichnungen*.
- **Add / remove sections and entries** – each section has an add button (e.g. “+ Schule hinzufügen”) which inserts a new entry pre-filled with a placeholder name, from/to date fields, a “present” option and a description field.
- **Design tab** – 10 color themes, including a reference theme inspired by a classic maroon CV layout with a grey sidebar.
- **Preview tab** – live CV preview with a print / save-as-PDF button.
- **Local persistence** – your data is stored in the browser's localStorage.
- **Mistral AI integration** – connect your Mistral AI account on the start screen to enable AI-powered CV editing. Once connected, an "Edit with AI" button appears in the header — describe what you want to change and the AI will update your CV automatically.

## Usage

Open `index.html` in a browser – no build step or dependencies required.

To host it for free, enable GitHub Pages on this repository: **Settings → Pages → Build and deployment → Deploy from a branch → `main` / `(root)`**.
