const questions = [
  {
    word: "Enormous",
    choices: ["Very small", "Very large", "Very quiet"],
    answer: "Very large"
  },
  {
    word: "Rapid",
    choices: ["Fast", "Sleepy", "Careful"],
    answer: "Fast"
  },
  {
    word: "Ancient",
    choices: ["Very old", "Brand new", "Colorful"],
    answer: "Very old"
  },
  {
    word: "Generous",
    choices: ["Willing to share", "Easy to scare", "Hard to find"],
    answer: "Willing to share"
  },
  {
    word: "Fragile",
    choices: ["Easily broken", "Extremely loud", "Full of energy"],
    answer: "Easily broken"
  }
];

const progress = document.querySelector("#progress");
const question = document.querySelector("#question");
const answers = document.querySelector("#answers");
const feedback = document.querySelector("#feedback");
const scoreDisplay = document.querySelector("#score");
const nextButton = document.querySelector("#next-button");

let currentQuestion = 0;
let score = 0;

function showQuestion() {
  const item = questions[currentQuestion];

  progress.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  question.textContent = `What does “${item.word}” mean?`;
  feedback.textContent = "";
  answers.replaceChildren();
  nextButton.hidden = true;
  nextButton.textContent = "Next question";

  item.choices.forEach((choice) => {
    const button = document.createElement("button");
    button.textContent = choice;
    button.addEventListener("click", () => chooseAnswer(button, choice));
    answers.append(button);
  });
}

function chooseAnswer(selectedButton, choice) {
  const correctAnswer = questions[currentQuestion].answer;

  if (choice === correctAnswer) {
    score++;
    feedback.textContent = "Correct!";
    selectedButton.classList.add("correct");
  } else {
    feedback.textContent = `Not quite. The answer is “${correctAnswer}.”`;
    selectedButton.classList.add("incorrect");
  }

  scoreDisplay.textContent = `Score: ${score}`;

  answers.querySelectorAll("button").forEach((button) => {
    button.disabled = true;

    if (button.textContent === correctAnswer) {
      button.classList.add("correct");
    }
  });

  nextButton.hidden = false;
}

nextButton.addEventListener("click", () => {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    showQuestion();
    return;
  }

  progress.textContent = "Quiz complete!";
  question.textContent = `You scored ${score} out of ${questions.length}.`;
  answers.replaceChildren();

  feedback.textContent =
    score === questions.length
      ? "Perfect score!"
      : "Nice work—play again to improve your score.";

  nextButton.textContent = "Play again";
  nextButton.onclick = () => window.location.reload();
});

showQuestion();