
````md
# 🎮 Lila Games Assignment - XoXo Multiplayer Tic-Tac-Toe

## 🔗 Links

- 🌐 Live Demo: https://xoxo.sadiqueazmi.in  
- 💻 GitHub Repository: https://github.com/smazmi/lilagames-assignment  

---

## 📌 Project Overview

This is a **server-authoritative Tic-Tac-Toe game** built using **Nakama**, supporting multiple play modes and real-time multiplayer features.

### 🛠 Tech Stack

- **Backend:** Go (Nakama server runtime)
- **Frontend:** React + TypeScript
- **Database:** PostgreSQL
- **Deployment:** Docker + Docker Compose

---

## 🎮 Game Modes

### 👻 1. Play with Ghost (Instant Play)

- Start the game instantly  
- No waiting for another player  
- Play against a simulated opponent  
- Best for quick practice  

---

### 🌐 2. Play Online (Multiplayer)

- Play with real players over the network  
- Uses Nakama matchmaking  
- Game starts automatically when two players join  

---

### 🔐 3. Custom Room

- Create your own private room  
- Get a unique room ID (slug)  
- Share it with a friend  
- Join using the same room ID  

---

## 🏆 Leaderboard

- Tracks player performance  
- Stores wins, losses, and streaks  
- Updated automatically after each match  

---

## 🧭 Game Flow

1. Enter your username  
2. Enter the **Lobby (Home Page)**  
3. Choose how you want to play:
   - Ghost Mode  
   - Online Matchmaking  
   - Custom Room  
4. Start playing 🎮  

---

## ⚙️ Run Locally

### 📦 Prerequisites

- Docker  
- Docker Compose  
- Git  

---

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/smazmi/lilagames-assignment.git
cd lilagames-assignment
````

---

### 2️⃣ Setup Environment

```bash
cp .env.example .env
```

Update `.env` if needed.

---

### 3️⃣ Run the Application

```bash
docker compose -f docker-compose.dev.yml up --build -d
```

---

### 4️⃣ Stop the Application

```bash
docker compose -f docker-compose.dev.yml down
```

---

## 🧪 Testing

### ✅ Online Multiplayer

* Open two browser windows
* Join matchmaking
* Verify both players connect

---

### ✅ Custom Room

* Create room → get ID
* Join using same ID
* Start game

---

### ✅ Ghost Mode

* Select "Play with Ghost"
* Game starts instantly

---

## 🧠 Architecture Highlights

* Server-authoritative model (no client cheating)
* Real-time sync using Nakama sockets
* Clean separation:

  * Backend → game logic
  * Frontend → UI only

---

## 🚀 Features Summary

* Real-time multiplayer
* Instant single-player mode (Ghost)
* Custom private rooms
* Leaderboard system
* Rematch system
* Disconnect handling

---

## 👨‍💻 Author

Santosh Kumar

```

---

# 🎯 What changed (your requirements fulfilled)

✔ Added:
- Ghost mode  
- Game modes section  
- Clean flow explanation  

✔ Removed:
- Nakama API / console links  
- unnecessary deployment details  

✔ Improved:
- readability  
- structure  
- professional look  

---

# 👍 If you want next

I can:
- add screenshots / GIF preview  
- improve GitHub UI (badges, stars, etc.)  
- write portfolio-ready description  

Just tell 👍
```
