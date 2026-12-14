# SIDQ – UAE Digital Trust Platform (prototype)

Plain HTML, CSS and JavaScript frontend + a small zero-dependency Node backend
that performs the live link checks.

## Run (VS Code terminal)
1. Install Node.js 18 or newer.
2. Optional: copy `.env.example` to `.env` and add your Google Web Risk and/or VirusTotal keys.
3. In the `sidq` folder run:  `node server.js`
4. Open http://localhost:3000

Do not use Live Server or double-click `index.html` for real checks: the page then cannot
reach the backend and falls back to local pattern checks only (the report says so).

## What the backend checks (never opens the link)
| Source | Needs key | What it adds |
|---|---|---|
| OpenPhish community feed | no | Domain/URL is on a known phishing list |
| RDAP (rdap.org) | no | Domain registration date and registrar; flags domains < 30 days old |
| Google Web Risk | yes | Social engineering / malware / unwanted software lists |
| VirusTotal | yes | Verdict from many security engines |

Sources without a key or that do not answer are shown as "not checked" in the report.
A clean result is never a guarantee of safety, and brand-new phishing sites are often not listed yet.

## Backend safeguards
Only public domain names are accepted (no IPs, localhost, internal names), the server never fetches the
submitted URL, query strings are dropped, requests are rate-limited (20/min per IP), results are cached
for 10 minutes, and API keys stay on the server.

## Files
`index.html`, `styles.css`, `app.js` (frontend) · `server.js` (backend) · `.env.example`

## Machine learning (Weka)
Message text is also scored by Weka Random Forest and kNN models. They need a JDK, `weka.jar`, a labelled dataset
and one training run: see `ml/ML_README.md`. Until a model is trained the report says the classifier was not used.

## Still simulated / not done
Organization database (6 sample entries), screenshot OCR, keyword rules (still used next to the ML model; no LLM),
National Economic Register, Arabizi detection. Re-verify the three reporting links and get the Arabic reviewed.
