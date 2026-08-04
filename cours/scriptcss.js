const quizData = [
  {
    question: "Que signifie CSS ?",
    options: [
      "Cascading Style Sheets",
      "Creative Style Sheets",
      "Computer Style Syntax"
    ],
    answer: 0
  },
  {
    question: "Quelle propriété est utilisée pour changer la couleur du texte ?",
    options: ["text-color", "font-color", "color"],
    answer: 2
  },
  {
    question: "Quel symbole est utilisé pour sélectionner une classe en CSS ?",
    options: [".", "#", "*"],
    answer: 0
  }
];

const container = document.getElementById('quiz-container');
const nextBtn = document.getElementById('next-btn');
const scoreDisplay = document.getElementById('score');
let currentQuestion = 0;
let score = 0;

function loadQuestion() {
  const q = quizData[currentQuestion];
  container.innerHTML = `
    <div class="question">${q.question}</div>
    ${q.options.map((opt, i) => `<div class="option" data-index="${i}">${opt}</div>`).join('')}
  `;
  nextBtn.style.display = "none";
  const options = document.querySelectorAll('.option');
  options.forEach(option => {
    option.addEventListener('click', selectAnswer);
  });
}

function selectAnswer(e) {
  const selected = parseInt(e.target.getAttribute('data-index'));
  const correct = quizData[currentQuestion].answer;
  const options = document.querySelectorAll('.option');
  options.forEach((opt, i) => {
    opt.classList.add(i === correct ? 'correct' : (i === selected ? 'incorrect' : ''));
    opt.style.pointerEvents = "none";
  });
  if (selected === correct) score++;
  nextBtn.style.display = "inline-block";
}

nextBtn.addEventListener('click', () => {
  currentQuestion++;
  if (currentQuestion < quizData.length) {
    loadQuestion();
  } else {
    container.innerHTML = "<h2>Quiz terminé !</h2>";
    scoreDisplay.textContent = `Votre score : ${score} / ${quizData.length}`;
    nextBtn.style.display = "none";
  }
});

loadQuestion();
