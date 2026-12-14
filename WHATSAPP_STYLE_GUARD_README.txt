SIDQ WhatsApp Style Guard -- hackathon prototype

INSTALL
1. Back up your existing SIDQ folder.
2. Copy ALL files from this patch into your existing sidq folder. Replace app.js,
   server.js, index.html, styles.css, and ai-backend/ai_server.py.
   Existing Python .venv and sidq_ai.py remain untouched.
3. Open ai-backend/START_AI.cmd; keep its window open.
4. Open START_SIDQ.cmd; keep its window open. Requires Node.js 18+.
5. Open http://localhost:3000/#style in Chrome.
6. Choose Load fictional demo > Build communication profile > Check message.

REAL WHATSAPP DEMO
- With permission from the contact, export WhatsApp chat WITHOUT media as .txt.
- Select the contact from the dropdown after uploading. The UI auto-fills
  the last 100 messages authored by that contact (not the other participant).
- Review history, tick consent, Build profile, enter new message, Check.
- For an unsupported export layout, paste one message per line (12+).

IMPORTANT LIMITATIONS
- This is an offline, heuristic stylometry demo plus optional local Llama 3.2 explanation.
- It does NOT train a specialized authorship verification model.
- Style deviation is NOT an impersonation probability or proof of fraud.
- Stickers, images, and voice notes are excluded from text export.
- It cannot monitor WhatsApp automatically or determine who controls an account.
- No profile data is persisted to disk; it exists in the browser tab until refresh.
- Locally hosted Ollama must be running; never use real chats without consent.
