const myicon = document.querySelectorAll(".icon");
const choices = ["rock", "paper", "scissor"];
const msg = document.getElementById("msg");

myicon.forEach((icon) => {
  icon.addEventListener("click", () => {
    const userChoice = icon.getAttribute("id");


    const randomIndex = Math.floor(Math.random() * 3);
    const computerChoice = choices[randomIndex];

    if (computerChoice === userChoice) {
      msg.textContent = `It's a Draw! You both chose ${userChoice}.`;
      msg.style.color = "orange";
    } else if (
      (userChoice === "rock" && computerChoice === "scissor") ||
      (userChoice === "paper" && computerChoice === "rock") ||
      (userChoice === "scissor" && computerChoice === "paper")
    ) {
      msg.textContent = `You Win! ${userChoice} beats ${computerChoice}.`;
      msg.style.color = "green";
    } else {
      msg.textContent = `You Lose! ${computerChoice} beats ${userChoice}.`;
      msg.style.color = "red";
    }
  });
});
