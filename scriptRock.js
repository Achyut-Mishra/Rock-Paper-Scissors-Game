let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const userPara = document.querySelector("#user-score");
const compPara = document.querySelector("#comp-score");

const genComputerChoice = () => {
  let options = ["rock", "paper", "scissors"];
  let randomInd = Math.floor(Math.random() * 3);
  return options[randomInd];
};

const drawGame = () => {
  msg.innerText = "Game was Draw";
  msg.style.backgroundColor = "Blue";
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    userScore++;
    userPara.innerText = `${userScore}`;

    msg.innerText = `You Win! Your ${userChoice} beats ${compChoice}`;
    msg.style.backgroundColor = "Green";
  } else {
    compScore++;
    compPara.innerText = `${compScore}`;

    msg.innerText = `You lose. ${compChoice} beats ${userChoice}`;
    msg.style.backgroundColor = "Red";
  }
};

const playGame = (userChoice) => {
  const compChoice = genComputerChoice();
  console.log("Computer choice = ", compChoice);

  if (userChoice === compChoice) drawGame();
  else {
    let userWin = true;

    if (userChoice === "rock") userWin = compChoice === "paper" ? false : true;
    else if (userChoice === "paper")
      userwin = compChoice === "scissors" ? false : true;
    else userWin = compChoice === "rock" ? false : true;

    showWinner(userWin, userChoice, compChoice);
  }
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice =
      choice.getAttribute(
        "id"
      ); /*Most important line . har choice jisko select kr
                                                   raha hun uski id ACCESS karne ke liye ye lagaya hai
                                                   taaki us id pr kuch operations perform kr sakoon
                                                   ye document.querySelector("choice"); se nhi ho paata 
                                                  kyoki wo koi choice de dega insted of what i chose from rock paper and scissors*/

    playGame(userChoice);
  });
});
