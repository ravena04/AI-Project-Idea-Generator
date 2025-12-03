# AI Project Idea Generator

This is a demo **AI-Based Project Idea Generator** using OpenAI's API (Node.js + Express backend) and a simple frontend.

## Project structure
```
ai-idea-generator/
├─ server.js
├─ package.json
├─ .env.example
└─ public/
   ├─ index.html
   └─ script.js
```

## Setup (local)
1. Install Node.js (v16+ recommended).
2. Clone or unzip this project.
3. Install dependencies:
   ```bash
   npm install
   ```
4. Create a `.env` file in project root (DO NOT COMMIT `.env`) and add:
   ```
   OPENAI_API_KEY=sk-REPLACE_ME
   PORT=3000
   ```
   Replace `sk-REPLACE_ME` with your OpenAI API key.
5. Start the server:
   ```bash
   npm start
   ```
6. Open `http://localhost:3000` in your browser.

## How it works
- Frontend sends POST `/api/generate` with `topic`, `audience`, `constraints`, `tone`.
- Backend constructs a prompt and calls OpenAI Chat Completions.
- Backend expects a JSON response with four ideas and returns it to the frontend.

## Notes & Tips
- Never expose your API key in frontend code.
- If the model returns non-JSON text, the server will return `raw_output` — you can tweak the prompt or post-process the text.
- For demo: use `temperature` 0.7–0.9 for creative outputs.
- Consider adding moderation, authentication, persistent storage (MongoDB), and rate-limiting for production.

## Demo script (for review)
1. Run server & open app.
2. Enter `Topic: AI in education`, `Constraints: web-only, 2-week demo`.
3. Click Generate and pick one idea to explain implementation steps.
4. Show code and architecture: frontend -> backend -> OpenAI API.

## License
MIT
