window.initQuiz = async function () {
    console.log("Initializing Quiz Page...");

    const urlParams = new URLSearchParams(window.location.search);
    const algoId = urlParams.get('id');

    // If no algoId, maybe show a list of quizzes? 
    // For now, if no ID, we might want to redirect or show a selection.
    // But let's keep existing logic: alert and redirect.
    if (!algoId) {
        // Check if we are on the main quiz listing page or a specific quiz
        // If the URL is just quiz.html without params, maybe we should show a list.
        // But existing logic assumes ID.
        // Let's see if there is a container for list.
        if (!document.getElementById('quiz-title')) {
            // Probably on a list page or different structure
            return;
        }

        // If we are here, we expect an ID
        // alert('No algorithm specified'); // Annoying in SPA if just navigating
        // window.location.href = 'algorithms.html';
        // return;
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

    if (!quizTitle) return; // Not on quiz page

    let questions = [];
    let currentQuestionIndex = 0;
    let score = 0;

    // Fetch Quiz
    try {
        // Mock data if backend fails or for demo
        const mockQuestions = [
            {
                question: "What is the main goal of this algorithm?",
                options: ["Classification", "Regression", "Clustering", "None"],
                answer: 0,
                explanation: "It is primarily used for classification tasks."
            },
            {
                question: "Which parameter controls overfitting?",
                options: ["Alpha", "Beta", "Gamma", "Delta"],
                answer: 0,
                explanation: "Alpha is the regularization parameter."
            }
        ];

        let data = null;
        try {
            const response = await fetch(`http://localhost:5000/api/quizzes/${algoId}`);
            if (response.ok) {
                data = await response.json();
            }
        } catch (e) {
            console.warn("Quiz backend fetch failed, using mock.");
        }

        if (!data) {
            data = { questions: mockQuestions };
        }

        questions = data.questions;
        quizTitle.textContent = `Quiz: ${algoId ? algoId.replace('-', ' ').toUpperCase() : 'General Knowledge'}`;
        loadQuestion();

    } catch (error) {
        if (questionText) questionText.textContent = "Error loading quiz. Please try again later.";
        console.error(error);
    }

    function loadQuestion() {
        if (currentQuestionIndex >= questions.length) {
            showResults();
            return;
        }
        const q = questions[currentQuestionIndex];
        if (questionText) questionText.textContent = `${currentQuestionIndex + 1}. ${q.question}`;
        if (optionsArea) {
            optionsArea.innerHTML = '';
            q.options.forEach((opt, index) => {
                const btn = document.createElement('button');
                btn.className = 'option-btn';
                btn.textContent = opt;
                btn.onclick = () => checkAnswer(index, q);
                optionsArea.appendChild(btn);
            });
        }
        if (feedbackArea) feedbackArea.classList.add('hidden');
    }

    function checkAnswer(selectedIndex, question) {
        // Disable all buttons
        const buttons = optionsArea.querySelectorAll('button');
        buttons.forEach(b => b.disabled = true);

        const isCorrect = selectedIndex === question.answer;
        if (isCorrect) {
            score++;
            buttons[selectedIndex].classList.add('correct');
            if (feedbackMsg) feedbackMsg.innerHTML = '<span class="success"><i class="fas fa-check-circle"></i> Correct!</span>';
        } else {
            buttons[selectedIndex].classList.add('wrong');
            if (buttons[question.answer]) buttons[question.answer].classList.add('correct');
            if (feedbackMsg) feedbackMsg.innerHTML = '<span class="error"><i class="fas fa-times-circle"></i> Wrong!</span>';
        }

        if (feedbackExpl) feedbackExpl.textContent = question.explanation;
        if (feedbackArea) feedbackArea.classList.remove('hidden');
    }

    if (nextBtn) {
        // Remove old listeners to avoid duplicates if re-initialized? 
        // Ideally we should clone node or handle this better. 
        // For now, assuming simple replacement.
        const newBtn = nextBtn.cloneNode(true);
        nextBtn.parentNode.replaceChild(newBtn, nextBtn);

        newBtn.addEventListener('click', () => {
            currentQuestionIndex++;
            if (currentQuestionIndex < questions.length) {
                loadQuestion();
            } else {
                showResults();
            }
        });
    }

    function showResults() {
        if (questionArea) questionArea.classList.add('hidden');
        if (feedbackArea) feedbackArea.classList.add('hidden');
        if (resultArea) resultArea.classList.remove('hidden');
        if (finalScore) finalScore.textContent = `${score} / ${questions.length}`;

        // Save progress (Mock)
        if (algoId) {
            let progress = JSON.parse(localStorage.getItem('ml_progress') || '{}');
            progress[algoId] = { score: score, total: questions.length, date: new Date().toISOString() };
            localStorage.setItem('ml_progress', JSON.stringify(progress));
        }
    }
};
