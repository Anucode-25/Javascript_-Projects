
        // Quiz questions
        const questions = [
            {
                question: "Which language is used to create web pages?",
                options: ["Python", "HTML", "Java", "C++"],
                answer: "HTML"
            },
            {
                question: "Which language is used for styling web pages?",
                options: ["CSS", "Python", "Java", "SQL"],
                answer: "CSS"
            },
            {
                question: "Which keyword declares a variable in JavaScript?",
                options: ["print", "int", "let", "echo"],
                answer: "let"
            },
            {
                question: "Which symbol is used for comments in JavaScript?",
                options: ["<!-- -->", "//", "#", "**"],
                answer: "//"
            },
            {
                question: "Which method displays a message in an alert box?",
                options: ["prompt()", "write()", "alert()", "print()"],
                answer: "alert()"
            }
        ];

        // Variables
        let currentQuestion = 0;
        let score = 0;
        let selectedAnswer = "";

        // Screen elements
        const welcomeScreen = document.getElementById("welcome-screen");
        const quizScreen = document.getElementById("quiz-screen");
        const resultScreen = document.getElementById("result-screen");

        // Quiz elements
        const startBtn = document.getElementById("startBtn");
        const questionCounter = document.getElementById("question-counter");
        const progressPercent = document.getElementById("progress-percent");
        const progressBar = document.getElementById("progress-bar");
        const questionElement = document.getElementById("question");
        const optionsElement = document.getElementById("options");
        const nextBtn = document.getElementById("nextBtn");
        const resultElement = document.getElementById("result");

        // Start Quiz Button Event
        startBtn.addEventListener("click", function() {
            welcomeScreen.classList.add("d-none");
            quizScreen.classList.remove("d-none");
            displayQuestion();
        });

        // Display question
        function displayQuestion() {
            selectedAnswer = "";

            const q = questions[currentQuestion];
            const letters = ["A", "B", "C", "D"];

            // Update counter & progress bar
            const currentNumber = currentQuestion + 1;
            const percent = Math.round((currentNumber / questions.length) * 100);
            questionCounter.textContent = `Question ${currentNumber} of ${questions.length}`;
            progressPercent.textContent = `${percent}%`;
            progressBar.style.width = `${percent}%`;

            // Set question text
            questionElement.textContent = q.question;

            // Clear and build option buttons with A, B, C, D badges
            optionsElement.innerHTML = "";

            q.options.forEach((option, index) => {
                const button = document.createElement("button");
                button.type = "button";
                button.classList.add("option-btn");

                button.innerHTML = `
                    <span class="option-letter">${letters[index]}</span>
                    <span>${option}</span>
                `;

                button.addEventListener("click", function() {
                    selectAnswer(option, button);
                });

                optionsElement.appendChild(button);
            });

            nextBtn.textContent =
                currentQuestion === questions.length - 1
                ? "Submit Quiz"
                : "Next Question";
        }

        // Select an answer
        function selectAnswer(option, button) {
            selectedAnswer = option;

            // Remove previous selection
            const buttons = document.querySelectorAll(".option-btn");
            buttons.forEach(btn => {
                btn.classList.remove("selected");
            });

            // Highlight selected answer
            button.classList.add("selected");
        }

        // Next question
        function nextQuestion() {
            if (selectedAnswer === "") {
                alert("Please select an answer!");
                return;
            }

            if (selectedAnswer === questions[currentQuestion].answer) {
                score++;
            }

            currentQuestion++;

            if (currentQuestion < questions.length) {
                displayQuestion();
            } else {
                showResult();
            }
        }

        // Display final result
        function showResult() {
            quizScreen.classList.add("d-none");
            resultScreen.classList.remove("d-none");

            const percentageScore = Math.round((score / questions.length) * 100);

            resultElement.innerHTML = `
                <div class="mb-2">
                    <i class="bi bi-trophy trophy-icon"></i>
                </div>
                <h2 class="brand-purple-text mb-3">Quiz Completed!</h2>
                <h3 class="fw-bold text-dark mb-2">${score} / ${questions.length}</h3>
                <p class="text-muted fs-5 mb-4">Your score: ${percentageScore}%</p>
                <button class="btn btn-purple" onclick="restartQuiz()">Restart Quiz</button>
            `;
        }

        // Restart quiz
        function restartQuiz() {
            currentQuestion = 0;
            score = 0;
            selectedAnswer = "";

            resultScreen.classList.add("d-none");
            quizScreen.classList.remove("d-none");

            displayQuestion();
        }

        // Button event
        nextBtn.addEventListener("click", nextQuestion);
    
