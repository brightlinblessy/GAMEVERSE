# 🎮 GameVerse

A full-featured gaming platform launcher built with **React 18** and **Firebase** — styled exactly after the GameVerse wireframe with authentication, live chat, game library, store, news, updates, leaderboard, and more.

---

## ✨ Features

| Feature | Description |
|---|---|
| 🔐 Authentication | Email/Password + Google Sign-In via Firebase Auth |
| 🏠 Dashboard | Featured game banner, recently played, updates, news |
| 📚 Library | Your game collection with filters |
| 🛒 Store | Browse and purchase games |
| 🔄 Game Updates | Download queue with progress bars |
| 📰 News | Announcements, events, community |
| 🏆 Achievements | Earned/locked achievement cards |
| 👥 Friends | Online/offline friends list with status |
| 💬 Live Chat | Real-time chat via Firebase Realtime Database |
| 🌙 Dark/Light Mode | Full theme toggle, persisted to localStorage |
| ⚙️ Settings | Account, appearance, notifications, Firebase status |

---

## 🚀 Quick Start

```bash
# 1. Unzip and install
npm install

# 2. Configure Firebase (see below)
# Edit src/firebase/config.js

# 3. Run
npm start
```

---

## 🔥 Firebase Setup — Step by Step

### Step 1: Create a Firebase Project

1. Go to [console.firebase.google.com](https://console.firebase.google.com)
2. Click **"Add project"**
3. Enter project name: `gameverse` (or anything you like)
4. Disable Google Analytics if you don't need it
5. Click **"Create project"** → wait for it to initialize

---

### Step 2: Register a Web App

1. In your project dashboard, click the **Web icon** `</>`
2. Enter app nickname: `gameverse-web`
3. Click **"Register app"**
4. You'll see a `firebaseConfig` object — **copy it**, you'll need it in Step 5

---

### Step 3: Enable Authentication

1. In the left sidebar, click **Build → Authentication**
2. Click **"Get started"**
3. Under **Sign-in method** tab, enable:
   - ✅ **Email/Password** → Enable → Save
   - ✅ **Google** → Enable → add your support email → Save

---

### Step 4: Create Firestore Database

1. In the left sidebar, click **Build → Firestore Database**
2. Click **"Create database"**
3. Choose **"Start in test mode"** (for development)
4. Select a region (e.g., `us-central`)
5. Click **"Done"**

**Add Firestore Security Rules** (for production):
```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /games/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /news/{id} {
      allow read: if true;
      allow write: if request.auth != null;
    }
    match /users/{userId} {
      allow read, write: if request.auth != null && request.auth.uid == userId;
    }
  }
}
```

---

### Step 5: Create Realtime Database (for Chat)

1. In the left sidebar, click **Build → Realtime Database**
2. Click **"Create Database"**
3. Choose **"Start in test mode"**
4. Click **"Enable"**
5. Copy the database URL — it looks like:
   `https://your-project-default-rtdb.firebaseio.com`
   → This is your `databaseURL` value

**Add Realtime Database Rules**:
```json
{
  "rules": {
    "chats": {
      "$roomId": {
        ".read": "auth != null",
        ".write": "auth != null"
      }
    }
  }
}
```

---

### Step 6: Paste Your Config

Open `src/firebase/config.js` and replace ALL placeholder values:

```js
const firebaseConfig = {
  apiKey: "AIzaSy...",                                    // from Firebase Console
  authDomain: "gameverse-abc.firebaseapp.com",
  databaseURL: "https://gameverse-abc-default-rtdb.firebaseio.com",  // ← REQUIRED for chat
  projectId: "gameverse-abc",
  storageBucket: "gameverse-abc.appspot.com",
  messagingSenderId: "123456789012",
  appId: "1:123456789012:web:abcdef1234567890",
};
```

> ⚠️ **`databaseURL` is critical** — without it, the Friends Panel live chat won't work.
> You copied this URL in Step 5.

---

### Step 7: (Optional) Seed Games Data to Firestore

The app works with local mock data by default. To seed your Firestore:

Add this temporarily inside `Dashboard.jsx`'s `useEffect`:

```js
import { gamesData, newsData } from "../../firebase/seedData";
import { collection, doc, setDoc } from "firebase/firestore";

// Inside useEffect:
for (const game of gamesData) {
  await setDoc(doc(collection(db, "games"), game.id), game);
}
for (const item of newsData) {
  await setDoc(doc(collection(db, "news"), item.id), item);
}
```

Remove this code after the first run.

---

### Step 8: Deploy (Optional)

```bash
npm run build
```

Then deploy to Firebase Hosting:

```bash
npm install -g firebase-tools
firebase login
firebase init hosting
# set build folder as public directory
# configure as SPA: Yes
firebase deploy
```

---

## 📁 Project Structure

```
src/
├── firebase/
│   ├── config.js          ← 🔥 YOUR FIREBASE CONFIG HERE
│   └── seedData.js        ← Mock games/news/friends data
├── context/
│   ├── AuthContext.jsx    ← Auth state + login/register/logout
│   ├── ThemeContext.jsx   ← Dark/light theme
│   └── ChatContext.jsx    ← Realtime chat via Firebase RTDB
├── components/
│   ├── auth/
│   │   ├── AuthPage.jsx   ← Login / Register / Forgot Password
│   │   └── ProtectedRoute.jsx
│   ├── layout/
│   │   ├── Topbar.jsx     ← Search, download bar, profile menu
│   │   ├── Sidebar.jsx    ← Left nav (Dashboard, Library, Store…)
│   │   └── FriendsPanel.jsx ← Right panel (friends, chat input)
│   └── pages/
│       ├── Dashboard.jsx  ← Home with featured game, recent, updates
│       ├── GamePages.jsx  ← Library, Store, Updates, News
│       └── UserPages.jsx  ← Profile, Achievements, Friends, Settings…
├── App.jsx                ← Router + shell layout
├── index.js
└── index.css              ← Full dark/light CSS theme system
```

---

## 🎨 Theme System

The app uses CSS custom properties for full dark/light switching:

```css
/* Dark (default) */
[data-theme="dark"] { --bg-base: #0d0f14; --accent: #4f8ef7; ... }

/* Light */
[data-theme="light"] { --bg-base: #f0f2f8; --accent: #2563eb; ... }
```

Toggle in the sidebar, topbar dropdown, or Settings page.

---

## 🛠 Tech Stack

- **React 18** with hooks
- **React Router v6**
- **Firebase 10** (Auth, Firestore, Realtime Database)
- **CSS Variables** — zero UI framework, custom design system
- **Google Fonts** — Rajdhani (display), Inter (body)

---

## 📝 Notes

- App works offline/without Firebase using local seed data
- The `databaseURL` field in your config is only needed for Realtime DB (chat feature)
- Google Sign-In requires your domain to be authorized in Firebase Console → Auth → Authorized Domains

---

© 2024 GameVerse. Built with React + Firebase.
