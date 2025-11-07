# 🟢 Node Server Starter

Hey hey! Welcome to your shiny new Node.js server project. This README will walk you through getting it up and running in no time.

---

## 🧩 Prerequisites

Before you jump in, make sure you’ve got these ready:
- [Node.js](https://nodejs.org/) (v16+ recommended)
- A good cup of coffee ☕ (optional but strongly recommended 😄)

---

## ⚙️ Setup

Clone this repo (or grab the files however you like):

```bash
git clone git clone git@bitbucket.org:ukumarappendd/aggregationlayer.git
cd AggregationLayer
```

Install dependencies:

```bash
npm install
```

---

## 🚀 Start the Server

To fire it up:

```bash
npm start
```

This runs the server on [http://localhost:5000](http://localhost:5000) by default.

If you’re using something like **nodemon** (highly recommended for dev), use:
```bash
npm run dev
```

---

## 🧠 Project Structure

```bash
.
├── main.js        # The main entry point
├── .env     # env file
├── package.json     # Project config and scripts
├── .gitignore       # Git stuff you don’t want committed
└── README.md        # You’re reading it right now 😉
```

---

## 🧰 Scripts

| Command | Description |
|----------|--------------|
| `npm start` | Start the production server |
| `npm run dev` | Start with nodemon for auto-reload |

---

## 🧩 Environment Variables

```
PORT=3000
NODE_ENV=development
FRONTEND_URL=Source web if calling from browser
```

---

## 🎉 You’re all set!

Hit `npm run dev`, open your browser, and enjoy the magic. ✨  
Happy coding, and may your server never crash! 😎

## Sample URL of the service
http://localhost:5000/api/location/getLatLong