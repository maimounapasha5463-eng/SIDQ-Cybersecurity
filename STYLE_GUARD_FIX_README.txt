SIDQ Style Guard — writing-style score and warning clarity update
===============================================================

WHAT IS FIXED
- The profile labelled "You" IS CORRECT if you are testing messages that claim to be written by you.
- Uses a person's past messages to build a more individual baseline: message lengths,
  casing, emojis, abbreviations, repeated spellings, punctuation and familiar terms.
- No longer displays a misleading "0/100" when a single message has no measurable
  style mismatch: it shows "No strong mismatch" or "Too short to judge".
- A familiar writing style does NOT mean a message is genuine. Scam indicators are
  always assessed separately, and the verdict explains that.
- Short messages are flagged as insufficient evidence for writing-style comparison.
- The results say "experimental indicator" instead of implying an authentication
  score or a probability of impersonation.
- Reduced one obvious false positive: "right now" in normal speech alone is no
  longer classified as urgency, nor is every occurrence of "send" a payment.

INSTALL ON WINDOWS
1. Stop START_AI.cmd and START_SIDQ.cmd with Ctrl+C in both CMD windows.
2. Make a backup copy of your Documents\sidq folder.
3. Extract this ZIP; copy the three files into your existing Documents\sidq folder,
   keeping the folders/paths exactly as shown:
      app.js                    -> Documents\sidq\app.js
      styles.css                -> Documents\sidq\styles.css
      ai-backend\style_engine.py -> Documents\sidq\ai-backend\style_engine.py
   If Windows asks, choose Replace. DO NOT delete your .venv folder.
4. Restart Documents\sidq\ai-backend\START_AI.cmd, then Documents\sidq\START_SIDQ.cmd.
5. Open http://localhost:3000/#style in Chrome and press Ctrl+Shift+R.
6. Import your consented WhatsApp .txt chat, select "You" (your own messages),
   then click "Build communication profile" AGAIN. Old profiles from the
   previous version are incompatible and cannot be reused.
7. Paste a new suspicious message and click "Check message against profile".

IMPORTANT
- The analysis can flag style departures and scam language, but it CANNOT prove
  an account was hacked or authenticate an identity.
- The 0-100 number, when shown, is a heuristic deviation indicator, not a
  validated impersonation likelihood. If insufficient evidence, no number is shown.
- No WhatsApp automatic monitoring. Chat .txt exports generally do not provide
  sticker images or non-text media for style learning.
- This update does not store the contact's chat in a database.
