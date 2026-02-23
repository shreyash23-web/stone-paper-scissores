let rock = document.getElementById("rock");
let paper = document.getElementById("paper");
let scissor = document.getElementById("scissor");
let userScore = document.getElementById("user-score");
let computerScore = document.getElementById("computer-score");
let result = document.getElementById("result");
let userScoreValue = 0;
let computerScoreValue = 0;

const generateComputerChoice = () => {
    const choices = ["rock", "paper", "scissor"];
    const randomIndex = Math.floor(Math.random() * 3);
    return choices[randomIndex];
}   
const drawGame = () => {
    result.innerText = "Game was draw. play again";
    result.style.backgroundColor = "#081b31";
}
const showWinner = (userWin, userChoice, computerChoice) => {
    if (userWin) {
        userScoreValue++;   
        userScore.innerText = userScoreValue;
        result.innerText = `you win! your ${userChoice} beats ${computerChoice}`;
        result.style.backgroundColor = "green";
    } else {
        computerScoreValue++;
        computerScore.innerText = computerScoreValue;
        result.innerText = `you lose! ${computerChoice} beats your ${userChoice}`;
        result.style.backgroundColor = "red";
    }
}
const playGame = (userChoice) => {
    const computerChoice = generateComputerChoice();
    if (userChoice === computerChoice) {
        drawGame();
    } else {
        let userWin = true;
        if (userChoice === "rock") {
            userWin = computerChoice === "paper" ? false : true;
        }
        else if (userChoice === "paper") {
            userWin = computerChoice === "scissor" ? false : true;
        }
        else {
            userWin = computerChoice === "rock" ? false : true;
        }
        showWinner(userWin, userChoice, computerChoice);
    }   
}
rock.addEventListener("click", () => playGame("rock"));
paper.addEventListener("click", () => playGame("paper"));
scissor.addEventListener("click", () => playGame("scissor"));
