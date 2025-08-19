const questions = [
  {
    type: "choice",
    question: "Укажите слово с НЕ, которое пишется раздельно:",
    answers: [
      { text: "(не)глубокий", correct: false },
      { text: "(не)был", correct: true },
      { text: "(не)красивый", correct: false },
      { text: "(не)доумение", correct: false }
    ]
  },
  {
    type: "choice",
    question: "Укажите слово с приставкой ПРИ-:",
    answers: [
      { text: "пр..вокзальный", correct: true },
      { text: "пр..бывать в городе", correct: false },
      { text: "пр..интересный", correct: false },
      { text: "пр..одолеть", correct: false }
    ]
  },
  {
    type: "choice",
    question: "Укажите ряд, где во всех словах пишется одна и та же буква на месте пропуска:",
    answers: [
      { text: "з..ря, оз..рение, з..рница", correct: true },
      { text: "обер..гать, соб..ру, заб..рать", correct: false },
      { text: "равн..на, ур..внение, пор..вняться", correct: false },
      { text: "пок..сить траву, ск..сить взгляд, прик..сить язык", correct: false }
    ]
  },
  {
    type: "open",
    question: "Как пишется слово: (не)смотря на трудности?",
    correctAnswers: ["несмотря"]
  },
  {
    type: "open",
    question: "Укажите падеж слова 'учителем' в предложении 'Я горжусь своим учителем'.",
    correctAnswers: ["творительный", "творительный падеж"]
  }
];

let currentQuestionIndex = 0;
let score = 0;

const startButton = document.getElementById("start-btn");
const questionContainer = document.getElementById("question-container");
const answersContainer = document.getElementById("answers-container");
const openContainer = document.getElementById("open-container");
const nextButton = document.getElementById("next-btn");
const resultContainer = document.getElementById("result");

startButton.addEventListener("click", () => {
  startButton.classList.add("hidden");
  questionContainer.classList.remove("hidden");
  answersContainer.classList.remove("hidden");
  startQuiz();
});

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultContainer.classList.add("hidden");
  nextButton.innerText = "Дальше";
  showQuestion();
}

function showQuestion() {
  resetState();
  let currentQuestion = questions[currentQuestionIndex];
  questionContainer.innerText = currentQuestion.question;

  if (currentQuestion.type === "choice") {
    answersContainer.classList.remove("hidden");

    currentQuestion.answers.forEach(answer => {
      const button = document.createElement("div");
      button.innerText = answer.text;
      button.classList.add("answer");
      button.addEventListener("click", () => selectAnswer(button, answer.correct));
      answersContainer.appendChild(button);
    });

  } else if (currentQuestion.type === "open") {
    openContainer.classList.remove("hidden");

    const input = document.createElement("input");
    input.type = "text";
    input.placeholder = "Введите ответ...";
    input.id = "open-answer";

    const checkBtn = document.createElement("button");
    checkBtn.innerText = "Проверить";

    checkBtn.addEventListener("click", () => {
      let userAnswer = input.value.trim().toLowerCase();
      let correctAnswers = currentQuestion.correctAnswers.map(a => a.toLowerCase());

      if (correctAnswers.includes(userAnswer)) {
        input.style.background = "#b9f6ca"; 
        score++;
      } else {
        input.style.background = "#ff8a80"; 
      }

      input.disabled = true;
      checkBtn.disabled = true;
      nextButton.classList.remove("hidden");
    });

    openContainer.appendChild(input);
    openContainer.appendChild(checkBtn);
  }
}

function resetState() {
  nextButton.classList.add("hidden");
  answersContainer.innerHTML = "";
  openContainer.innerHTML = "";
  openContainer.classList.add("hidden");
}

function selectAnswer(selectedButton, isCorrect) {
  const buttons = answersContainer.querySelectorAll(".answer");
  buttons.forEach(button => {
    button.style.pointerEvents = "none";
  });

  if (isCorrect) {
    selectedButton.classList.add("correct");
    score++;
  } else {
    selectedButton.classList.add("wrong");
  }

  buttons.forEach(btn => {
    if (questions[currentQuestionIndex].answers.find(a => a.text === btn.innerText && a.correct)) {
      btn.classList.add("correct");
    }
  });

  nextButton.classList.remove("hidden");
}

nextButton.addEventListener("click", () => {
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    showQuestion();
  } else {
    showResult();
  }
});

function showResult() {
  resetState();
  questionContainer.innerText = "Тест завершён!";
  resultContainer.classList.remove("hidden");
  let percent = Math.round((score / questions.length) * 100);
  resultContainer.innerText = `${score} из ${questions.length} верно (${percent}%)`;
  nextButton.innerText = "Пройти снова";
  nextButton.classList.remove("hidden");
  nextButton.onclick = () => {
    startQuiz();
  };
}
