function goTo(page) {
  window.location.href = page;
}
let questions = [
  { q: "What is HTML?", options: ["Language", "Protocol", "OS"], answer: 0 },
  { q: "CSS is used for?", options: ["Structure", "Design", "Database"], answer: 1 },
  { q: "JS stands for?", options: ["Java Software", "JavaScript", "JustScript"], answer: 1 }
];

let current = 0, score = 0, time = 60;

function loadQuestion() {
  const q = questions[current];
  document.getElementById("question").innerText = q.q;
  const options = document.getElementById("options");
  options.innerHTML = "";
  q.options.forEach((opt, i) => {
    options.innerHTML += `<li><input type="radio" name="opt" value="${i}"> ${opt}</li>`;
  });
}

function nextQuestion() {
  const selected = document.querySelector("input[name='opt']:checked");
  if (selected && parseInt(selected.value) === questions[current].answer) {
    score++;
  }
  current++;
  if (current < questions.length) {
    loadQuestion();
  } else {
    localStorage.setItem('score', score);
    window.location = 'result.html';
  }
}

function countdown() {
  if (time <= 0) {
    nextQuestion();
    return;
  }
  document.getElementById('time').innerText = time--;
  setTimeout(countdown, 1000);
}

if (document.getElementById('quiz')) {
  loadQuestion();
  countdown();
}
