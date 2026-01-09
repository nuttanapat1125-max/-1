document.addEventListener('DOMContentLoaded', () => {
    // --- Smooth Scroll & Animations (Existing) ---
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                targetElement.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    const observerOptions = {
        root: null,
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('opacity-100', 'translate-y-0');
                entry.target.classList.remove('opacity-0', 'translate-y-10');
            }
        });
    }, observerOptions);

    const animatedElements = document.querySelectorAll('.glass-card, h2, .grid > div, .flex > div');
    animatedElements.forEach((el) => {
        el.classList.add('transition-all', 'duration-700', 'opacity-0', 'translate-y-10');
        observer.observe(el);
    });


    // --- Quiz Logic ---
    const startBtn = document.getElementById('start-btn');
    const restartBtn = document.getElementById('restart-btn');
    const startScreen = document.getElementById('start-screen');
    const quizScreen = document.getElementById('quiz-screen');
    const resultScreen = document.getElementById('result-screen');

    const questionText = document.getElementById('question-text');
    const optionsContainer = document.getElementById('options-container');
    const questionCounter = document.getElementById('question-counter');
    const scoreDisplay = document.getElementById('score-display');
    const progressBar = document.getElementById('progress-bar');
    const finalScore = document.getElementById('final-score');
    const resultMessage = document.getElementById('result-message');
    const resultIcon = document.getElementById('result-icon');

    let currentQuestionIndex = 0;
    let score = 0;
    let shuffledQuestions = [];

    if (startBtn && typeof quizData !== 'undefined') {
        startBtn.addEventListener('click', startQuiz);
        restartBtn.addEventListener('click', startQuiz);
    }

    function startQuiz() {
        startScreen.classList.add('hidden');
        resultScreen.classList.add('hidden');
        quizScreen.classList.remove('hidden');

        // Shuffle questions
        shuffledQuestions = [...quizData].sort(() => Math.random() - 0.5);

        currentQuestionIndex = 0;
        score = 0;
        updateUI();
        loadQuestion();
    }

    function loadQuestion() {
        const currentQuestion = shuffledQuestions[currentQuestionIndex];

        // Animate out
        questionText.style.opacity = 0;
        optionsContainer.style.opacity = 0;

        setTimeout(() => {
            questionText.innerText = currentQuestion.question;
            optionsContainer.innerHTML = '';

            // Create option buttons
            currentQuestion.options.forEach((option, index) => {
                const button = document.createElement('button');
                button.innerText = option;
                button.classList.add(
                    'w-full', 'p-4', 'text-left', 'rounded-xl', 'bg-gray-800',
                    'hover:bg-gray-700', 'transition-all', 'border', 'border-transparent',
                    'hover:border-brand-primary'
                );
                button.addEventListener('click', () => selectAnswer(index));
                optionsContainer.appendChild(button);
            });

            // Animate in
            questionText.style.opacity = 1;
            optionsContainer.style.opacity = 1;
            updateUI();
        }, 300);
    }

    function selectAnswer(selectedIndex) {
        const currentQuestion = shuffledQuestions[currentQuestionIndex];
        const buttons = optionsContainer.querySelectorAll('button');
        const correctIndex = currentQuestion.correct;

        // Disable all buttons
        buttons.forEach(btn => btn.disabled = true);

        // Highlight correct and wrong answers
        if (selectedIndex === correctIndex) {
            score++;
            buttons[selectedIndex].classList.add('bg-green-600', 'border-green-400');
            buttons[selectedIndex].classList.remove('bg-gray-800', 'hover:bg-gray-700');
        } else {
            buttons[selectedIndex].classList.add('bg-red-600', 'border-red-400');
            buttons[selectedIndex].classList.remove('bg-gray-800', 'hover:bg-gray-700');
            // Show correct answer
            buttons[correctIndex].classList.add('bg-green-600', 'border-green-400');
            buttons[correctIndex].classList.remove('bg-gray-800');
        }

        scoreDisplay.innerText = `คะแนน: ${score}`;

        // Next question delay
        setTimeout(() => {
            currentQuestionIndex++;
            if (currentQuestionIndex < shuffledQuestions.length) {
                loadQuestion();
            } else {
                showResults();
            }
        }, 1500); // Wait 1.5s before next question
    }

    function updateUI() {
        questionCounter.innerText = `ข้อที่ ${currentQuestionIndex + 1} / ${shuffledQuestions.length}`;
        const progress = ((currentQuestionIndex) / shuffledQuestions.length) * 100;
        progressBar.style.width = `${progress}%`;
    }

    function showResults() {
        quizScreen.classList.add('hidden');
        resultScreen.classList.remove('hidden');

        finalScore.innerText = `${score} / ${shuffledQuestions.length}`;

        const percentage = (score / shuffledQuestions.length) * 100;
        if (percentage >= 80) {
            resultMessage.innerText = "สุดยอด! คุณคือผู้เชี่ยวชาญ AI ตัวจริง";
            resultIcon.innerText = "🏆";
        } else if (percentage >= 50) {
            resultMessage.innerText = "ทำได้ดี! เรียนรู้อีกนิดคุณจะเก่งขึ้นแน่นอน";
            resultIcon.innerText = "👍";
        } else {
            resultMessage.innerText = "พยายามอีกครั้งนะ! สู้ๆ";
            resultIcon.innerText = "📚";
        }
    }
});
