let playerScore = 0;
let computerScore = 0;
let gameOver = false;

let scoreDiv;
let roundResultDiv;
let gameStatusDiv;
let resetButton;
let rockButton;
let paperButton;
let scissorsButton;

// Wait for DOM to load before accessing elements
document.addEventListener('DOMContentLoaded', function() {
    scoreDiv = document.getElementById('score');
    roundResultDiv = document.getElementById('round-result');
    gameStatusDiv = document.getElementById('game-status');
    resetButton = document.getElementById('reset');
    rockButton = document.getElementById('rock');
    paperButton = document.getElementById('paper');
    scissorsButton = document.getElementById('scissors');

    // Event listeners for game buttons
    rockButton.addEventListener('click', () => playRound('rock'));
    paperButton.addEventListener('click', () => playRound('paper'));
    scissorsButton.addEventListener('click', () => playRound('scissors'));
    
    // Event listener for reset button
    resetButton.addEventListener('click', resetGame);
});

function getComputerChoice() {
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}

function playRound(playerSelection) {
    if (gameOver) return;

    const computerSelection = getComputerChoice();
    let result = '';

    if (playerSelection === computerSelection) {
        result = `It's a tie! Both chose ${playerSelection}.`;
    } else if (
        (playerSelection === 'rock' && computerSelection === 'scissors') ||
        (playerSelection === 'paper' && computerSelection === 'rock') ||
        (playerSelection === 'scissors' && computerSelection === 'paper')
    ) {
        playerScore++;
        result = `You win this round! ${playerSelection} beats ${computerSelection}.`;
    } else {
        computerScore++;
        result = `You lose this round! ${computerSelection} beats ${playerSelection}.`;
    }

    updateDisplay(result);
    checkWinner();
}

function updateDisplay(result) {
    scoreDiv.textContent = `Player: ${playerScore} | Computer: ${computerScore}`;
    roundResultDiv.textContent = result;
}

function checkWinner() {
    if (playerScore === 5) {
        gameStatusDiv.textContent = 'Congratulations! You won the game!';
        endGame();
    } else if (computerScore === 5) {
        gameStatusDiv.textContent = 'Game Over! Computer wins!';
        endGame();
    }
}

function endGame() {
    gameOver = true;
    rockButton.disabled = true;
    paperButton.disabled = true;
    scissorsButton.disabled = true;
    resetButton.style.display = 'block';
}

function resetGame() {
    playerScore = 0;
    computerScore = 0;
    gameOver = false;
    scoreDiv.textContent = 'Player: 0 | Computer: 0';
    roundResultDiv.textContent = 'Choose your weapon to start!';
    gameStatusDiv.textContent = '';
    rockButton.disabled = false;
    paperButton.disabled = false;
    scissorsButton.disabled = false;
    resetButton.style.display = 'none';
}