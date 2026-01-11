function getComputerChoice(){
    const choices = ['rock', 'paper', 'scissors'];
    const randomIndex = Math.floor(Math.random() *3);
    return choices[randomIndex];
}

function playRound(playerSelection, computerSelection){
    playerSelection = playerSelection.toLowerCase();

    if (playerSelection === computerSelection) {
        return "It's a tie!";
    }
    else if (
        (playerSelection === 'rock' && computerSelection === 'scissors') ||
        (playerSelection === 'paper' && computerSelection === 'rock') ||
        (playerSelection === 'scissors' && computerSelection === 'paper')
    ) {
        return `You win! ${playerSelection} beats ${computerSelection}.`;
    } else {
        return `You lose! ${computerSelection} beats ${playerSelection}.`;
    }
}

function game(){
    let playerScore = 0;
    let computerScore = 0;
    const rounds = 5;

    for (let i = 0; i < rounds; i++) {
        const playerChoice = prompt(`Round ${i + 1}: Enter rock, paper, or scissors:`);

        if (!playerChoice){
            console.log("Game cancelled");
                return;
        }

        const computerChoice = getComputerChoice();
        const result = playRound(playerChoice, computerChoice);
        console.log(result);

        if (result.startsWith('You win')) {
            playerScore++;
        } else if (result.startsWith('You lose')) {
            computerScore++;
        }

        console.log(`Score - You: ${playerScore}, Computer: ${computerScore}`);
    }

    if (playerScore > computerScore) {
        console.log("Congratulations! You are the winner!");
    }
    else if (computerScore > playerScore) {
        console.log("Sorry! The computer wins!");
    }
    else {
        console.log("It's a tie!");
    }
}

game();