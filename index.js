const Actions = {
	Rock: "rock",
	Paper: "paper",
	Scissors: "scissors"
}


function getComputerChoice() {
	let random = Math.random() * 3;

	if (random <= 1) {
		return Actions.Rock;
	} else if (random > 2) {
		return Actions.Paper;
	} else {
		return Actions.Scissors;
	}
}

function getHumanChoice() {
	let userPrompt = prompt(
		"Choose your action: (paper, rock, scissors)", Actions.Rock
	).toLowerCase();

	if (userPrompt == Actions.Rock) {
		return Actions.Rock;
	} else if (userPrompt == Actions.Paper) {
		return Actions.Paper;
	} else if (userPrompt == Actions.Scissors) {
		return Actions.Scissors;
	} else {
		console.error("Player choose an invalid action: " + userPrompt)
	}
}

console.log("Human choose: " + getHumanChoice())
console.log("Computer choose: " + getComputerChoice())
