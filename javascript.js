function getComputerChoice() {
    const myArray = ["rock","paper","scissors"];
    const randomIndex = Math.floor(Math.random()*myArray.length);
    const randomElement = myArray[randomIndex];
    return randomElement;
}

function getHumanChoice() {
    let userInput = prompt("Choose from Rock,Paper,Scissors");
    return userInput;
}

function playGame() {
    let humanScore = 0;
    let computerScore = 0;

    function playRound(humanChoice, computerChoice) {
        let humanChoiceValue = humanChoice.toLowerCase();
        if (humanChoiceValue == computerChoice) {
            console.log("It's a tie. Try Again");
        } else if (humanChoiceValue == "rock") {
            if (computerChoice == "paper") {
                console.log("You lose! Paper beats Rock");
                computerScore += 1;
            } else {
                console.log("You win! Rock beats Scissors");
                humanScore += 1;
            }
        } else if (humanChoiceValue == "paper") {
            if (computerChoice == "rock") {
                console.log("You win! Rock beats Paper");
                humanScore += 1;
            } else {
                console.log("You lose! Scissors beats Paper");
                computerScore += 1;
            }
        } else { // humanChoiceValue == scissors
            if (computerChoice == "rock") {
                console.log("You lose! Rock beats Scissors");
                computerScore += 1;
            } else {
                console.log("You win! Rock beats Paper");
                humanScore += 1;
            }
        }
        console.log("human Score:"+humanScore);
        console.log("computer Score:"+computerScore);
    }
    for (let i = 0; i < 5; i++) {
        playRound(getHumanChoice(), getComputerChoice());
        console.log("round:"+(i+1));
        }        
}

playGame();
