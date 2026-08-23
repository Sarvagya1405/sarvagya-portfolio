# Sarvagya Portfolio

Premium full-stack personal portfolio for **Sarvagya Soham**.

## Included
- Responsive premium/corporate frontend
- Sarvagya profile photo
- Resume PDF
- Python / ML / Prompt Engineering / SQL skills
- Projects, education and contact sections
- Working contact form
- Node.js + Express backend
- SQLite database for contact messages
- `/api/health`, `/api/profile`, `/api/contact`, `/api/messages`
- Ready for local development and Node-compatible hosting

## Run locally

### Requirements
- Node.js 18+ (Node 20+ recommended)
- VS Code

### Steps
1. Extract this ZIP.
2. Open the extracted folder in VS Code.
3. Open VS Code Terminal.
4. Run:
   `npm install`
5. Then:
   `npm start`
6. Open:
   `http://localhost:3000`

The SQLite database is automatically created at `data/portfolio.db`.

## Contact messages
Messages submitted through the website are stored in the SQLite database.

For production, protect `/api/messages` with authentication before deploying publicly. This starter keeps the endpoint available for local testing.

## Deployment
This app requires a Node.js-capable host. If your current hosting is cPanel, use cPanel's **Setup Node.js App** (if provided by the hosting company), upload the project, run `npm install`, set the application startup file to `server.js`, and start/restart the app.

For VPS deployment, run the app behind Nginx with HTTPS.

Before public launch:
- Set a production `PORT` if your host requires one.
- Add authentication to `/api/messages`.
- Add rate limiting / CAPTCHA to the contact endpoint.
- Configure a persistent database volume.
- Enable HTTPS.
- Back up `data/portfolio.db`.

## Project structure

sarvagya_portfolio/
├── public/
│   ├── index.html
│   ├── styles.css
│   ├── app.js
│   └── assets/
│       ├── sarvagya-profile.jpg
│       └── Sarvagya-Soham-Resume.pdf
├── data/
├── uploads/
├── server.js
├── package.json
└── README.md
