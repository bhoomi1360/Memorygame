const emojis = ["🍎","🍌","🍓","🍒","🍇","🍉","🥝","🍍"];
let cardsArray = [...emojis, ...emojis]; // duplicate for pairs
let firstCard, secondCard;
let lockBoard = false;
let matches = 0;
let moves = 0;

const gameBoard = document.getElementById("game-board");
const matchesCount = document.getElementById("matches-count");
const movesCount = document.getElementById("moves-count");
const winMessage = document.getElementById("win-message");

// Shuffle cards
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        let j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
}

function startGame() {
    gameBoard.innerHTML = "";
    shuffle(cardsArray);
    matches = 0;
    moves = 0;
    matchesCount.textContent = matches;
    movesCount.textContent = moves;
    winMessage.style.display = "none";

    cardsArray.forEach((emoji) => {
        const card = document.createElement("div");
        card.classList.add("card");
        card.dataset.emoji = emoji;
        card.innerHTML = "❓";
        card.addEventListener("click", flipCard);
        gameBoard.appendChild(card);
    });
}

function flipCard() {
    if (lockBoard) return;
    if (this === firstCard) return;

    this.textContent = this.dataset.emoji;
    this.classList.add("flipped");

    if (!firstCard) {
        firstCard = this;
        return;
    }

    secondCard = this;
    moves++;
    movesCount.textContent = moves;

    checkForMatch();
}

function checkForMatch() {
    if (firstCard.dataset.emoji === secondCard.dataset.emoji) {
        disableCards();
        matches++;
        matchesCount.textContent = matches;

        if (matches === emojis.length) {
            setTimeout(() => {
                winMessage.style.display = "flex";
            }, 500);
        }
    } else {
        unflipCards();
    }
}

function disableCards() {
    firstCard.removeEventListener("click", flipCard);
    secondCard.removeEventListener("click", flipCard);
    firstCard.classList.add("matched");
    secondCard.classList.add("matched");
    resetBoard();
}

function unflipCards() {
    lockBoard = true;
    setTimeout(() => {
        firstCard.textContent = "❓";
        secondCard.textContent = "❓";
        firstCard.classList.remove("flipped");
        secondCard.classList.remove("flipped");
        resetBoard();
    }, 1000);
}

function resetBoard() {
    [firstCard, secondCard] = [null, null];
    lockBoard = false;
}

function restartGame() {
    startGame();
}

// Start game on load
startGame();
