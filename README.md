# Skies — Weather App

A responsive weather app with a **server-side API proxy** so your OpenWeatherMap key is never exposed to the browser.

## Project Structure

```
skies-weather/
├── server.js          ← Node.js/Express proxy (API key lives here)
├── package.json
└── public/
    └── index.html     ← Frontend (no API key, calls /api/*)
```

## Setup & Run

### 1. Install dependencies
```bash
npm install
```

### 2. Start the server
```bash
npm start
```

### 3. Open in browser
```
http://localhost:3000
```

## How it works

```
Browser → GET /api/weather?q=London   →   Your Server → OpenWeatherMap API
                                      ←   (key added server-side, never sent to browser)
```

- The browser only ever talks to **your own server** (`/api/weather`, `/api/forecast`)
- Your server attaches the API key before forwarding to OpenWeatherMap
- Inspecting network traffic or page source reveals **zero secrets**

## Deploying to a VPS / Self-hosted server

```bash
# Install Node.js 18+ on your server, then:
git clone / upload your files
npm install
npm start

# Or run with PM2 for persistent process:
npm install -g pm2
pm2 start server.js --name skies
pm2 save
```

Use **Nginx** as a reverse proxy on port 80/443:
```nginx
server {
    listen 80;
    server_name yourdomain.com;

    location / {
        proxy_pass http://localhost:3000;
        proxy_http_version 1.1;
        proxy_set_header Host $host;
    }
}
```
