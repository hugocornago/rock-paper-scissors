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


console.log(getComputerChoice())
