const words = ['JAVASCRIPT', 'BROWSER', 'WEBSITE', 'KEYBOARD', 'FUNCTION', 'STYLESHEET', 'DEVELOPER'];
const wordElement = document.getElementById('word');
const keyboardElement = document.getElementById('keyboard');
const attemptsElement = document.getElementById('attempts');
const messageElement = document.getElementById('message');
const restartButton = document.getElementById('restart');
const bodyParts = document.querySelectorAll('.body');

let secretWord = '';
let guessedLetters = new Set();
let wrongGuesses = 0;
let gameOver = false;

function startGame() {
  secretWord = words[Math.floor(Math.random() * words.length)];
  guessedLetters = new Set();
  wrongGuesses = 0;
  gameOver = false;
  messageElement.textContent = 'Choose a letter to begin.';
  attemptsElement.textContent = '6';
  bodyParts.forEach((part) => {
    part.style.display = 'none';
  });
  createKeyboard();
  updateWord();
}

function createKeyboard() {
  keyboardElement.innerHTML = '';
  'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split('').forEach((letter) => {
    const button = document.createElement('button');
    button.className = 'key';
    button.type = 'button';
    button.textContent = letter;
    button.addEventListener('click', () => guessLetter(letter, button));
    keyboardElement.appendChild(button);
  });
}

function updateWord() {
  wordElement.textContent = secretWord
    .split('')
    .map((letter) => guessedLetters.has(letter) ? letter : '_')
    .join(' ');
}

function guessLetter(letter, button) {
  if (gameOver) return;
  button.disabled = true;
  guessedLetters.add(letter);

  if (!secretWord.includes(letter)) {
    wrongGuesses += 1;
    bodyParts[wrongGuesses - 1].style.display = 'block';
    attemptsElement.textContent = String(6 - wrongGuesses);
  }

  updateWord();
  checkGameState();
}

function checkGameState() {
  const wordSolved = secretWord.split('').every((letter) => guessedLetters.has(letter));
  if (wordSolved) {
    gameOver = true;
    messageElement.textContent = 'You solved it!';
    disableKeyboard();
  } else if (wrongGuesses === 6) {
    gameOver = true;
    wordElement.textContent = secretWord.split('').join(' ');
    messageElement.textContent = 'Game over. Try a new word.';
    disableKeyboard();
  }
}

function disableKeyboard() {
  keyboardElement.querySelectorAll('button').forEach((button) => {
    button.disabled = true;
  });
}

restartButton.addEventListener('click', startGame);
startGame();
