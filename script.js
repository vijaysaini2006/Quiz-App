const questions = [
  {
    question: "Which is the largest planet in our solar system?",
    options: ["Earth", "Jupiter", "Mars", "Saturn"],
    answer: 1
  },
  {
    question: "Who is known as the Father of Computers?",
    options: ["Albert Einstein", "Charles Babbage", "Isaac Newton", "Alan Turing"],
    answer: 1
  },
  {
    question: "What is the national animal of India?",
    options: ["Tiger", "Lion", "Elephant", "Peacock"],
    answer: 0
  },
  {
    question: "Which gas do humans need to survive?",
    options: ["Oxygen", "Carbon Dioxide", "Hydrogen", "Nitrogen"],
    answer: 0
  },
  {
    question: "HTML stands for?",
    options: ["Hyper Trainer Marking Language", "Hyper Text Markup Language", "High Text Making Language", "Hyper Tool Markup Level"],
    answer: 1
  }
];

let currentQuestion = 0;
let score = 0;
let selectedAnswers = [];

const questionEl = document.getElementById("question");
const optionBtns = document.querySelectorAll(".option-btn");
const resultBox = document.getElementById("result-box");
const quizBox = document.getElementById("quiz-box");
const resultText = document.getElementById("result-text");
const animationEl = document.getElementById("animation");

function loadQuestion() {
  const q = questions[currentQuestion];
  questionEl.textContent = q.question;
  optionBtns.forEach((btn, index) => {
    btn.textContent = q.options[index];
    btn.style.background = "#f1f1f1";
  });
}

function selectOption(index) {
  selectedAnswers[currentQuestion] = index;
  optionBtns.forEach(btn => btn.style.background = "#f1f1f1");
  optionBtns[index].style.background = "#ffdde1";
}

function nextQuestion() {
  if (currentQuestion < questions.length - 1) {
    currentQuestion++;
    loadQuestion();
  } else {
    showResult();
  }
}

function prevQuestion() {
  if (currentQuestion > 0) {
    currentQuestion--;
    loadQuestion();
  }
}

function showResult() {
  quizBox.classList.add("hidden");
  resultBox.classList.remove("hidden");

  score = selectedAnswers.filter((ans, i) => ans === questions[i].answer).length;
  resultText.textContent = `You scored ${score} out of ${questions.length}!`;

  if (score === questions.length) {
    animationEl.textContent = "🌟👏 Excellent! You're a genius!";
  } else if (score >= questions.length / 2) {
    animationEl.textContent = "😊👍 Good job! Keep practicing!";
  } else {
    animationEl.textContent = "😢💪 Don't worry, try again!";
  }
}

function restartQuiz() {
  currentQuestion = 0;
  score = 0;
  selectedAnswers = [];
  quizBox.classList.remove("hidden");
  resultBox.classList.add("hidden");
  loadQuestion();
}

loadQuestion();
