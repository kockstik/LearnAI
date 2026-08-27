const modeSelect = document.querySelector('#mode');
const prompt = document.querySelector('#prompt');
const questionType = document.querySelector('#question-type');
const hint = document.querySelector('#hint');
const answers = document.querySelector('#answers');
const feedback = document.querySelector('#feedback');
const nextButton = document.querySelector('#next');

const letters = [...new Set(CAPITALS.map(({ capital }) => capital[0].toUpperCase()))]
  .sort((a, b) => a.localeCompare(b, 'ru'));
modeSelect.innerHTML = ['<option value="all">Все столицы</option>', ...letters.map(letter => `<option value="${letter}">Столицы на «${letter}»</option>`)].join('');

let current;
let answered = false;

function shuffle(items) {
  return [...items].sort(() => Math.random() - 0.5);
}

function pool() {
  const letter = modeSelect.value;
  return letter === 'all' ? CAPITALS : CAPITALS.filter(item => item.capital[0].toUpperCase() === letter);
}

function newQuestion() {
  const available = pool();
  current = available[Math.floor(Math.random() * available.length)];
  const askForCountry = Math.random() >= 0.5;
  const answer = askForCountry ? current.country : current.capital;
  const values = CAPITALS.map(item => askForCountry ? item.country : item.capital);
  const alternatives = shuffle([...new Set(values.filter(value => value !== answer))]).slice(0, 7);
  const choices = shuffle([answer, ...alternatives]);

  questionType.textContent = askForCountry ? 'СТОЛИЦА' : 'СТРАНА';
  prompt.textContent = askForCountry ? current.capital : current.country;
  hint.textContent = askForCountry ? 'Выберите страну' : 'Выберите столицу';
  feedback.textContent = '';
  feedback.className = 'feedback';
  answers.replaceChildren(...choices.map(choice => {
    const button = document.createElement('button');
    button.type = 'button';
    button.className = 'answer';
    button.textContent = choice;
    button.addEventListener('click', () => choose(button, choice, answer));
    return button;
  }));
  answered = false;
}

function choose(button, choice, correctAnswer) {
  if (answered) return;
  answered = true;
  const buttons = answers.querySelectorAll('.answer');
  buttons.forEach(item => {
    item.disabled = true;
    if (item.textContent === correctAnswer) item.classList.add('correct');
  });
  if (choice === correctAnswer) {
    feedback.textContent = 'Верно';
    feedback.classList.add('correct');
  } else {
    button.classList.add('incorrect');
    feedback.textContent = `Правильный ответ: ${correctAnswer}`;
    feedback.classList.add('wrong');
  }
}

modeSelect.addEventListener('change', newQuestion);
nextButton.addEventListener('click', newQuestion);
newQuestion();
