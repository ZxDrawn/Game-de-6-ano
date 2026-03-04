// Variáveis de Estado
let currentQuestionIndex = 0;
let shuffledQuestions = [];
let teams = []; // Array of {name: "Team A", score: 0, color: "#fff"}
let currentTeamTurn = 0;
let timeLimit = 20; // Default
let timerInterval;
let timeLeft;
let usedQuestionIds = []; // Persists across restarts within the same session

// DOM Elements
const startScreen = document.getElementById('start-screen');
const gameScreen = document.getElementById('game-screen');
const endScreen = document.getElementById('end-screen');
const startBtn = document.getElementById('start-btn');
const nextBtn = document.getElementById('next-btn');
const restartBtn = document.getElementById('restart-btn');
const exitBtn = document.getElementById('exit-btn');
const questionText = document.getElementById('question-text');
const categoryBadge = document.getElementById('category-badge');
const difficultyBadge = document.getElementById('difficulty-badge');
const optionsContainer = document.getElementById('options-container');
const feedbackMsg = document.getElementById('feedback-msg');
const timerValueSpan = document.getElementById('timer-value');
const timerDisplayDiv = document.querySelector('.timer-display');
const currentTeamNameSpan = document.getElementById('current-team-name');
const currentTeamScoreSpan = document.getElementById('current-team-score');
const turnIndicatorDiv = document.querySelector('.turn-indicator');
const progressFill = document.getElementById('progress-fill');
const rankingContainer = document.getElementById('ranking-container');

const teamInputs = [
    document.getElementById('team1-name'),
    document.getElementById('team2-name'),
    document.getElementById('team3-name')
];

let selectedTeamCount = 1;
let selectedColors = ["#e74c3c", "#3498db", "#2ecc71"];

// Setup Screen Logic
document.querySelectorAll('.count-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.count-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        selectedTeamCount = parseInt(btn.dataset.count);

        // Show/Hide inputs
        document.getElementById('group-team2').classList.add('hidden');
        document.getElementById('group-team3').classList.add('hidden');

        if (selectedTeamCount >= 2) document.getElementById('group-team2').classList.remove('hidden');
        if (selectedTeamCount >= 3) document.getElementById('group-team3').classList.remove('hidden');
    });
});

document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        timeLimit = parseInt(btn.dataset.time);
    });
});

// Color Pickers
document.querySelectorAll('.color-picker').forEach((picker, teamIndex) => {
    Array.from(picker.children).forEach(option => {
        option.addEventListener('click', () => {
            // Remove selected from siblings
            Array.from(picker.children).forEach(sib => sib.classList.remove('selected'));
            option.classList.add('selected');
            selectedColors[teamIndex] = option.dataset.color;
        });
    });
});

// Inicialização
startBtn.addEventListener('click', startGame);
nextBtn.addEventListener('click', () => {
    currentQuestionIndex++;
    currentTeamTurn = (currentTeamTurn + 1) % teams.length;
    setNextQuestion();
});
restartBtn.addEventListener('click', () => {
    endScreen.classList.remove('active');
    startScreen.classList.add('active');
});
exitBtn.addEventListener('click', () => {
    if (confirm("Tem certeza que deseja sair? O progresso será perdido.")) {
        clearInterval(timerInterval);
        gameScreen.classList.remove('active');
        startScreen.classList.add('active');
    }
});

function startGame() {
    // Inicializar Times com Cores
    teams = [];
    for (let i = 0; i < selectedTeamCount; i++) {
        let name = teamInputs[i].value.trim() || `Equipe ${i + 1}`;
        teams.push({
            name: name,
            score: 0,
            color: selectedColors[i] || '#6c5ce7'
        });
    }

    startScreen.classList.remove('active');
    endScreen.classList.remove('active');
    gameScreen.classList.add('active');

    if (typeof window.questions !== 'undefined') {
        const questionsPerTeam = 15;
        const totalQuestionsNeeded = selectedTeamCount * questionsPerTeam;

        // Filter out used questions
        let availableQuestions = window.questions.filter(q => !usedQuestionIds.includes(q.id));

        // If not enough questions, reset used list (recycle)
        if (availableQuestions.length < totalQuestionsNeeded) {
            alert("Todas as perguntas foram utilizadas! Recomeçando o banco de perguntas.");
            usedQuestionIds = [];
            availableQuestions = [...window.questions];
        }

        shuffledQuestions = availableQuestions.sort(() => Math.random() - 0.5).slice(0, totalQuestionsNeeded);

        // Mark selected questions as used
        shuffledQuestions.forEach(q => usedQuestionIds.push(q.id));

    } else {
        alert("Erro: Arquivo de perguntas não carregado.");
        return;
    }

    currentQuestionIndex = 0;
    currentTeamTurn = 0;
    updateHeader();
    setNextQuestion();
}

function updateHeader() {
    const currentTeam = teams[currentTeamTurn];
    currentTeamNameSpan.innerText = `Vez de: ${currentTeam.name}`;
    currentTeamScoreSpan.innerText = `${currentTeam.score} pts`;

    // Aplicar cor da equipe
    turnIndicatorDiv.style.backgroundColor = currentTeam.color;
    turnIndicatorDiv.style.boxShadow = `0 4px 15px ${currentTeam.color}80`; // 80 is alpha
}

function setNextQuestion() {
    resetState();
    updateHeader();
    if (currentQuestionIndex < shuffledQuestions.length) {
        showQuestion(shuffledQuestions[currentQuestionIndex]);
        updateProgress();
        startTimer();
    } else {
        endGame();
    }
}

function startTimer() {
    timeLeft = timeLimit;
    timerValueSpan.innerText = timeLeft;
    timerDisplayDiv.classList.remove('warning');

    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        timeLeft--;
        timerValueSpan.innerText = timeLeft;

        if (timeLeft <= 5) {
            timerDisplayDiv.classList.add('warning');
        }

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            handleTimeout();
        }
    }, 1000);
}

function handleTimeout() {
    feedbackMsg.innerText = "Tempo Esgotado!";
    feedbackMsg.classList.remove('hidden');
    feedbackMsg.style.color = "var(--wrong-color)";

    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;

    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
        const btnIndex = parseInt(button.dataset.index);
        if (btnIndex === correctIndex) {
            button.classList.add('correct');
        }
    });

    nextBtn.classList.remove('hidden');
}

function showQuestion(question) {
    questionText.innerText = question.question;
    categoryBadge.innerText = question.category;

    // Difficulty Badge
    difficultyBadge.innerText = question.difficulty;
    difficultyBadge.className = ''; // reset
    if (question.difficulty === 'Fácil') difficultyBadge.classList.add('badge-easy');
    else if (question.difficulty === 'Médio') difficultyBadge.classList.add('badge-medium');
    else if (question.difficulty === 'Difícil') difficultyBadge.classList.add('badge-hard');

    question.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.innerText = option;
        button.classList.add('option-btn');
        button.dataset.index = index;
        button.addEventListener('click', selectAnswer);
        optionsContainer.appendChild(button);
    });
}

function resetState() {
    nextBtn.classList.add('hidden');
    feedbackMsg.classList.add('hidden');
    feedbackMsg.innerText = '';
    clearInterval(timerInterval);
    while (optionsContainer.firstChild) {
        optionsContainer.removeChild(optionsContainer.firstChild);
    }
}

function selectAnswer(e) {
    clearInterval(timerInterval);

    const selectedButton = e.target;
    const selectedIndex = parseInt(selectedButton.dataset.index);
    const currentQuestion = shuffledQuestions[currentQuestionIndex];
    const correctIndex = currentQuestion.answer;

    Array.from(optionsContainer.children).forEach(button => {
        button.disabled = true;
        const btnIndex = parseInt(button.dataset.index);
        if (btnIndex === correctIndex) {
            button.classList.add('correct');
        }
    });

    if (selectedIndex === correctIndex) {
        // Pontuação baseada na dificuldade
        let points = 10;
        if (currentQuestion.difficulty === 'Médio') points = 15;
        if (currentQuestion.difficulty === 'Difícil') points = 25;

        teams[currentTeamTurn].score += points;
        currentTeamScoreSpan.innerText = `${teams[currentTeamTurn].score} pts`;
    } else {
        selectedButton.classList.add('wrong');
    }

    nextBtn.classList.remove('hidden');
}

function updateProgress() {
    const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
    progressFill.style.width = `${progress}% `;
}

function endGame() {
    gameScreen.classList.remove('active');
    endScreen.classList.add('active');

    const sortedTeams = [...teams].sort((a, b) => b.score - a.score);

    rankingContainer.innerHTML = '';

    sortedTeams.forEach((team, index) => {
        const div = document.createElement('div');
        div.classList.add('ranking-item');

        // Aplicar cor do time no ranking também (opcional, mas fica legal)
        div.style.borderLeft = `5px solid ${team.color}`;

        if (index === 0) {
            div.classList.add('winner');
            div.innerHTML = `
                <div style="display:flex; align-items:center;">
                    <span class="rank-position">1º</span>
                    <span>${team.name}</span>
                    <span class="star-icon">⭐</span>
                </div>
                <span>${team.score} pts</span>
            `;
        } else {
            div.innerHTML = `
                <div style="display:flex; align-items:center;">
                    <span class="rank-position">${index + 1}º</span>
                    <span>${team.name}</span>
                </div>
                <span>${team.score} pts</span>
            `;
        }

        rankingContainer.appendChild(div);
    });
}

// Snow Effect
function createSnowflakes() {
    const snowflakesCount = 50;
    for (let i = 0; i < snowflakesCount; i++) {
        const snowflake = document.createElement('div');
        snowflake.classList.add('snowflake');
        snowflake.innerText = '❄';

        // Random positioning and animation properties
        snowflake.style.left = Math.random() * 100 + 'vw';
        snowflake.style.animationDuration = Math.random() * 3 + 2 + 's'; // 2-5s
        snowflake.style.opacity = Math.random();
        snowflake.style.fontSize = Math.random() * 10 + 10 + 'px';

        document.body.appendChild(snowflake);

        // Reset position when animation ends to keep snow falling continuously
        snowflake.addEventListener('animationiteration', () => {
            snowflake.style.left = Math.random() * 100 + 'vw';
        });
    }
}

// Call on load
createSnowflakes();
