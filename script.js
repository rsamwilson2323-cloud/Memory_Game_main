const moves = document.getElementById("moves-count");
const timeValue = document.getElementById("time");
const startButton = document.getElementById("start");
const stopButton = document.getElementById("stop");
const gameContainer = document.querySelector(".game-container");
const result = document.getElementById("result");
const controls = document.querySelector(".controls-container");

let cards;
let interval;
let firstCard = false;
let secondCard = false;

// Sound on click
const clickSound = new Audio("Untitled video - Made with Clipchamp.mp3");

//two pair match
const matchSound = new Audio("WIN sound effect no copyright.mp3");
//all cards are match
const winSound = new Audio("win.mp3");

//background music
const bgMusic = new Audio("background.mp3"); 
bgMusic.loop = true;
bgMusic.volume = 0.1; 


// Animal images array
const items = [
  { name: "Goku", image: "goku_normal.webp" },
  { name: "Vegeta", image: "vegeta_normal.webp" },
  { name: "Gohan", image: "gohan.webp" },
  { name: "Ginyu", image: "ginyu.webp" },
  { name: "Krilin", image: "Krilin_Universo7.webp" },
  { name: "Picolo", image: "picolo_normal.webp" },
  { name: "Zarbon", image: "zarbon.webp" },
  { name: "Tenshinhan", image: "Tenshinhan_Universo7.webp" },
  { name: "Bulma", image: "bulma.webp" },
  { name: "Celula", image: "celula.webp" },
  { name: "Dodoria", image: "dodoria.webp" },
  { name: "Freezer", image: "Freezer.webp" },
];

let seconds = 0, minutes = 0;
let movesCount = 0, winCount = 0;

const timeGenerator = () => {
  seconds += 1;
  if (seconds >= 60) {
    minutes += 1;
    seconds = 0;
  }
  let secondsValue = seconds < 10 ? `0${seconds}` : seconds;
  let minutesValue = minutes < 10 ? `0${minutes}` : minutes;
  timeValue.innerHTML = `<span>Time:</span>${minutesValue}:${secondsValue}`;
};

const movesCounter = () => {
  movesCount += 1;
  moves.innerHTML = `<span>Moves:</span>${movesCount}`;
};

const generateRandom = (size = 4) => {
  let tempArray = [...items];
  let cardValues = [];
  size = (size * size) / 2;
  for (let i = 0; i < size; i++) {
    const randomIndex = Math.floor(Math.random() * tempArray.length);
    cardValues.push(tempArray[randomIndex]);
    tempArray.splice(randomIndex, 1);
  }
  return cardValues;
};

const matrixGenerator = (cardValues, size = 4) => {
  gameContainer.innerHTML = "";
  cardValues = [...cardValues, ...cardValues];
  cardValues.sort(() => Math.random() - 0.5);
  for (let i = 0; i < size * size; i++) {
    gameContainer.innerHTML += `
      <div class="card-container" data-card-value="${cardValues[i].name}">
        <div class="card-before">?</div>
        <div class="card-after">
          <img src="${cardValues[i].image}" class="image" />
        </div>
      </div>
    `;
  }

  gameContainer.style.gridTemplateColumns = `repeat(${size}, auto)`;
  cards = document.querySelectorAll(".card-container");

  cards.forEach((card) => {
    card.addEventListener("click", () => {
      clickSound.currentTime = 0;
      clickSound.play();

      if (!card.classList.contains("matched") && !card.classList.contains("flipped")) {
        card.classList.add("flipped");

        if (!firstCard) {
          firstCard = card;
          firstCardValue = card.getAttribute("data-card-value");
        } else {
          movesCounter();
          secondCard = card;
          let secondCardValue = card.getAttribute("data-card-value");

          if (firstCardValue === secondCardValue) {
            matchSound.currentTime = 0;
            matchSound.play();

            firstCard.classList.add("matched");
            secondCard.classList.add("matched");
            firstCard = false;
            winCount += 1;

            if (winCount === Math.floor(cardValues.length / 2)) {
              setTimeout(() => {
                winSound.play();
                result.innerHTML = `<h2>You Won</h2><h4>Moves: ${movesCount}</h4>`;
                stopGame();
              }, 500); // slight delay so match sound doesn't overlap
          }


            if (winCount === Math.floor(cardValues.length / 2)) {
              result.innerHTML = `<h2>You Won</h2><h4>Moves: ${movesCount}</h4>`;
              stopGame();
            }
          } else {
            let [tempFirst, tempSecond] = [firstCard, secondCard];
            firstCard = false;
            secondCard = false;

            setTimeout(() => {
              tempFirst.classList.remove("flipped");
              tempSecond.classList.remove("flipped");
            }, 900);
          }
        }
      }
    });
  });
};

// Start game
startButton.addEventListener("click", () => {
  movesCount = 0;
  seconds = 0;
  minutes = 0;
  controls.classList.add("hide");
  stopButton.classList.remove("hide");
  startButton.classList.add("hide");
  interval = setInterval(timeGenerator, 1000);
  moves.innerHTML = `<span>Moves:</span> ${movesCount}`;
  initializer();

  // Optional: Restart and Slightly increase volume
  bgMusic.currentTime = 0;
  bgMusic.volume = 0.2;
  bgMusic.play();
});

// Stop game
stopButton.addEventListener(
  "click",
  (stopGame = () => {
    controls.classList.remove("hide");
    stopButton.classList.add("hide");
    startButton.classList.remove("hide");
    clearInterval(interval);

    //Stop background music
    bgMusic.pause();
    bgMusic.currentTime = 0;
  })
);

// Init function
const initializer = () => {
  result.innerText = "";
  winCount = 0;
  let cardValues = generateRandom();
  matrixGenerator(cardValues);
};
