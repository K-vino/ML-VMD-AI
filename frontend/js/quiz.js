document.addEventListener('DOMContentLoaded', async () => {
    const urlParams = new URLSearchParams(window.location.search);
    const algoId = urlParams.get('id');

    if (!algoId) {
        alert('No algorithm specified');
        window.location.href = 'algorithms.html';
        return;
    }

    const quizTitle = document.getElementById('quiz-title');
    const questionText = document.getElementById('question-text');
    const optionsArea = document.getElementById('options-area');
    const feedbackArea = document.getElementById('feedback-area');
    const feedbackMsg = document.getElementById('feedback-msg');
    const feedbackExpl = document.getElementById('feedback-explanation');
    const nextBtn = document.getElementById('next-btn');
    const resultArea = document.getElementById('result-area');
    const questionArea = document.getElementById('question-area');
    const finalScore = document.getElementById('final-score');

    let questions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    // Fetch Quiz
    try {
        const response = await fetch(`http://localhost:5000/api/quizzes/${algoId}`);
        if (!response.ok) throw new Error('Quiz not found');
        const data = await response.json();

        questions = data.questions;
        quizTitle.textContent = `Quiz: ${algoId.replace('-', ' ').toUpperCase()}`;
        loadQuestion();

    } catch (error) {
        questionText.textContent = "Error loading quiz. Please try again later.";
        console.error(error);
    }

    function loadQuestion() {
        const q = questions[currentQuestionIndex];
        questionText.textContent = `${currentQuestionIndex + 1}. ${q.question}`;
        optionsArea.innerHTML = '';
        feedbackArea.classList.add('hidden');

        q.options.forEach((opt, index) => {
            const btn = document.createElement('button');
            btn.className = 'option-btn';
            btn.textContent = opt;
            btn.onclick = () => checkAnswer(index, q);
            optionsArea.appendChild(btn);
        });
    }

    function checkAnswer(selectedIndex, question) {
        // Disable all buttons
        const buttons = optionsArea.querySelectorAll('button');
        buttons.forEach(b => b.disabled = true);

        const isCorrect = selectedIndex === question.answer;
        if (isCorrect) {
            score++;
            buttons[selectedIndex].classList.add('correct');
            feedbackMsg.innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Correct!</span>';
        } else {
            buttons[selectedIndex].classList.add('wrong');
            buttons[question.answer].classList.add('correct');
            feedbackMsg.innerHTML = '<span class="error"><i class="fas fa-times-circle"></i> Wrong!</span>';
        }

        feedbackExpl.textContent = question.explanation;
        feedbackArea.classList.remove('hidden');
    }

    nextBtn.addEventListener('click', () => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            loadQuestion();
        } else {
            showResults();
        }
    });

    function showResults() {
        questionArea.classList.add('hidden');
        feedbackArea.classList.add('hidden');
        resultArea.classList.remove('hidden');
        finalScore.textContent = `${score} / ${questions.length}`;

        // Save progress (Mock)
        let progress = JSON.parse(localStorage.getItem('ml_progress') || '{}');
        progress[algoId] = { score: score, total: questions.length, date: new Date().toISOString() };
        localStorage.setItem('ml_progress', JSON.stringify(progress));
    }
});
