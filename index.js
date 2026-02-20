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

const RoundResult = {
	Victory: "victory",
	Draw: "draw",
	Lose: "lose",
}

function playRound(score, humanChoice, computerChoice) {
	if (humanChoice == computerChoice) {
		console.log("It's a Draw! You both choose " + humanChoice)
		return RoundResult.Draw
	}
	else if (
			 (humanChoice == Actions.Paper		&& computerChoice == Actions.Rock)
		|| (humanChoice == Actions.Rock			&& computerChoice == Actions.Scissors)
		|| (humanChoice == Actions.Scissors && computerChoice == Actions.Paper)
	) {
		score.human += 1;
		console.log("You Win! " + humanChoice + " beats " + computerChoice + "!")
		return RoundResult.Victory
	}
	else {
		score.computer += 1;
		console.log("You Lose! " + humanChoice + " loses against " + computerChoice + "!")
		return RoundResult.Lose
	}
}

function playGame() {
	let score = {
		human: 0,
		computer: 0
	}

	let iterations = 0;

	while (iterations++ < 5) {
		let human = getHumanChoice()
		let computer = getComputerChoice()

		console.log("Human choose: " + human)
		console.log("Computer choose: " + computer)

		playRound(score, human, computer)
	}

	console.log("Computer points: " + score.computer)
	console.log("Human points: " + score.human)
}

playGame()
