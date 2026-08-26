# 🐉 Memory_Game_main

> A fun and interactive **Dragon Ball-themed memory matching game** built with **HTML5, CSS3, and JavaScript**.

**Memory_Game_main** challenges players to find all matching character pairs while completing the game in the **fewest possible moves and shortest possible time**.

The game features randomized cards, animated card flipping, move tracking, a live timer, sound effects, background music, a Dragon Ball video background, and a responsive interface for desktop and mobile devices.

---

## ✨ Features

* 🐉 Dragon Ball-themed gameplay
* 🃏 4 × 4 memory card grid
* 🔀 Randomized card arrangement
* 🎯 Match identical character pairs
* 👥 Multiple Dragon Ball characters
* 🔄 Smooth 3D card-flip animation
* 📊 Live move counter
* ⏱️ Real-time game timer
* 🔊 Card click sound effect
* ✨ Matching sound effect
* 🏆 Victory sound effect
* 🎵 Background music during gameplay
* 🎬 Video background on the start screen
* 🏆 Win screen with final move count
* ⛔ Stop Game functionality
* 📱 Responsive design
* 💻 Desktop and mobile support
* 🌈 Animated gradient background
* 🔥 Neon-style visual effects
* ⚡ Fast browser-based gameplay
* 🚫 No backend required
* 🚫 No database required

---

## 🎮 How to Play

### 1. Start the Game

Click the **Start Game** button.

A new randomized set of cards will be generated.

### 2. Flip a Card

Click any card to reveal the hidden character.

### 3. Find Its Pair

Click another card and try to find the matching character.

### 4. Match

If both cards contain the same character, they remain revealed.

```text
Goku  +  Goku
   ↓
✅ Match
```

### 5. Wrong Match

If the two cards are different, they automatically flip back after a short delay.

```text
Goku  +  Vegeta
   ↓
❌ Not a Match
```

### 6. Win

Continue until every pair has been matched.

When all pairs are found, the game displays:

```text
🏆 You Won
Moves: XX
```

---

## 🐲 Characters

The game currently includes these characters:

* Goku
* Vegeta
* Gohan
* Ginyu
* Krilin
* Picolo
* Zarbon
* Tenshinhan
* Bulma
* Celula
* Dodoria
* Freezer

The game randomly selects **8 characters** from the available character collection and creates two cards for each selected character.

```text
8 Characters
     ×
2 Matching Cards
     =
16 Cards
```

The 16 cards are shuffled before being placed on the game board.

---

## 🎯 Game Statistics

### 📊 Moves

The **Moves** counter tracks the number of card-matching attempts made by the player.

Example:

```text
Moves: 15
```

The goal is to complete the game using as few moves as possible.

### ⏱️ Time

The game includes a live timer that starts when the player starts the game.

Example:

```text
Time: 01:32
```

The timer stops when the game is completed or the player selects **Stop Game**.

---

## 🔀 Randomized Gameplay

Every time a new game starts, the cards are generated and shuffled again.

The process is:

```text
Available Characters
        ↓
Random Character Selection
        ↓
Create Character Pairs
        ↓
Duplicate Each Character
        ↓
Shuffle Cards
        ↓
Generate 4 × 4 Board
```

This ensures that the card arrangement changes between games.

---

## 🃏 Card Flip Animation

Each card contains two sides:

```text
┌─────────────┐
│      ?      │
│    FRONT    │
└─────────────┘

       ↓

┌─────────────┐
│  CHARACTER  │
│    IMAGE    │
└─────────────┘
```

CSS 3D transformations are used to create the card-flipping effect.

The project uses:

* `perspective`
* `rotateY()`
* `backface-visibility`
* CSS transitions
* 3D transforms

---

## 🔊 Sound Effects

The game includes multiple audio elements.

### 🖱️ Card Click

A click sound plays when a card is selected.

### ✨ Matching Cards

A matching sound plays when two identical cards are found.

### 🏆 Winning Sound

A victory sound plays when all cards have been matched.

### 🎵 Background Music

Background music starts when the game begins and stops when the game ends.

The background music volume is kept relatively low during gameplay.

---

## 🎬 Video Background

The start screen includes a Dragon Ball-themed video background.

The video is configured to:

* ▶️ Autoplay
* 🔁 Loop continuously
* 🔇 Start muted
* 🖥️ Cover the screen
* 🎨 Appear behind the game controls

This creates a more immersive start screen.

---

## 🎨 UI & Design

The interface uses a Dragon Ball-inspired visual theme.

### Main visual elements

* 🔴 Red gradients
* 🟡 Golden yellow highlights
* ⚫ Dark backgrounds
* 🔥 Neon glow effects
* ✨ Animated backgrounds
* 🃏 Glowing memory cards
* 🎯 Interactive buttons

The background uses an animated gradient that continuously changes position.

Cards and buttons also use glowing effects to create a game-like appearance.

---

## 📱 Responsive Design

The application includes responsive CSS styling for smaller displays.

It is designed to work across:

* 🖥️ Desktop
* 💻 Laptop
* 📱 Mobile
* 📲 Tablet

The layout adjusts for smaller screen sizes using CSS media queries.

---

# 🛠️ Tech Stack

### Frontend

* HTML5
* CSS3
* JavaScript

### Web Technologies

* DOM API
* CSS Grid
* CSS 3D Transforms
* CSS Animations
* CSS Transitions
* JavaScript Events
* JavaScript Timers
* HTML5 Audio
* HTML5 Video

### External Resources

The project uses Google Fonts and Font Awesome through external CDN resources in the HTML file.

---

# 🧠 Game Logic

The main game logic is implemented in `script.js`.

The game follows this flow:

```text
Start Game
    ↓
Reset Game Statistics
    ↓
Generate Random Characters
    ↓
Create Character Pairs
    ↓
Shuffle Cards
    ↓
Generate Card Grid
    ↓
Flip First Card
    ↓
Flip Second Card
    ↓
Compare Cards
    ↓
   Match?
   /    \
 Yes     No
 ↓        ↓
Keep     Flip
Cards    Back
 ↓        ↓
Continue Game
    ↓
All Pairs Matched?
    ↓
   🏆 WIN
```

---

# 📁 Project Structure

```text
Memory_Game_main/
│
├── index.html
├── style.css
├── script.js
│
├── ball.png
│
├── goku_normal.webp
├── vegeta_normal.webp
├── gohan.webp
├── ginyu.webp
├── Krilin_Universo7.webp
├── picolo_normal.webp
├── zarbon.webp
├── Tenshinhan_Universo7.webp
├── bulma.webp
├── celula.webp
├── dodoria.webp
└── Freezer.webp
│
├── Draginballsuper.mp4
├── background.mp3
├── win.mp3
├── WIN sound effect no copyright.mp3
├── Untitled video - Made with Clipchamp.mp3
│
├── README.md
└── LICENSE
```

---

# 🚀 Installation

No installation or backend setup is required.

### Clone the repository

```bash
git clone https://github.com/rsamwilson2323-cloud/Memory_Game_main.git
```

### Navigate to the project

```bash
cd Memory_Game_main
```

### Run the game

Open:

```text
index.html
```

in a modern web browser.

You can also double-click `index.html` to launch the game.

---

# 💻 Local Development

For development, you can use **VS Code + Live Server**.

### Steps

1. Open `Memory_Game_main` in VS Code.
2. Open `index.html`.
3. Start Live Server.
4. Open the generated local URL.
5. Click **Start Game**.

No backend server, database, or API is required for the game itself.

---

# 🎯 Project Objectives

This project demonstrates practical frontend and JavaScript game-development concepts such as:

* Interactive web interfaces
* DOM manipulation
* Event handling
* Randomization
* Array manipulation
* Game-state management
* Card matching logic
* Timers
* CSS animations
* CSS 3D transformations
* Browser audio
* Browser video
* Responsive web design

---

# 🧩 Concepts Demonstrated

* HTML structure
* CSS Grid
* Responsive CSS
* CSS animations
* CSS transitions
* CSS 3D transformations
* JavaScript arrays
* Random selection
* Array shuffling
* DOM manipulation
* Event listeners
* Conditional statements
* `setInterval()`
* `setTimeout()`
* Dynamic HTML generation
* Audio playback
* Video playback
* Game-state tracking
* Match detection
* Win-condition detection

---

# 🔮 Future Improvements

Possible future enhancements include:

* 🏆 High-score system
* 💾 LocalStorage best scores
* 🎚️ Multiple difficulty levels
* 🃏 6 × 6 game mode
* 🃏 8 × 8 game mode
* ⭐ Scoring system
* 🥇 Leaderboard
* ⏱️ Best-time tracking
* 🔥 Combo system
* ❤️ Lives system
* 🎮 Keyboard controls
* 🔊 Sound on/off controls
* 🎵 Music on/off controls
* 🔄 Restart Game button
* 🐉 More Dragon Ball characters
* ⚡ Character transformation animations
* 🏆 Achievement system
* 📊 Detailed game statistics
* 🌙 Additional visual themes

---

# 🤝 Contributing

Contributions are welcome!

### 1. Fork the repository

### 2. Create a feature branch

```bash
git checkout -b feature/amazing-feature
```

### 3. Make your changes

### 4. Commit your changes

```bash
git commit -m "Add amazing feature"
```

### 5. Push your branch

```bash
git push origin feature/amazing-feature
```

### 6. Open a Pull Request

---

# 📄 License

This project contains a `LICENSE` file in the repository.

Please refer to the license file for the applicable terms and conditions.

---

# ⭐ Support the Project

If you like **Memory_Game_main**:

⭐ Star the repository

🍴 Fork the project

🐞 Report bugs

💡 Suggest improvements

🚀 Share the project

🐉 Challenge your friends

---

# 🔗 Repository

**GitHub Repository:**

https://github.com/rsamwilson2323-cloud/Memory_Game_main.git

---

## 👨‍💻 Author

**Sam Wilson**

Passionate about building interactive web applications, games, AI-powered projects, and creative frontend experiences.

### Interests

* 🤖 Artificial Intelligence
* 🧠 Machine Learning
* 👁️ Computer Vision
* 🌐 Full Stack Development
* 🎮 Game Development
* 🎨 UI/UX Design
* ⚡ Creative Coding

---

# 🐉 Memory_Game_main

### Flip. Match. Remember. Win. ⚡

**Built with HTML5 + CSS3 + JavaScript ❤️**
