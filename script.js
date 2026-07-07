const questions = [
    {
        question: "Which language is primarily used for React?",
        answers: [
            { text: "Python", correct: false },
            { text: "JavaScript", correct: true },
            { text: "Java", correct: false },
            { text: "C++", correct: false }
        ]
    },
    {
        question: "Which SQL command is used to retrieve data from a database?",
        answers: [
            { text: "INSERT", correct: false },
            { text: "UPDATE", correct: false },
            { text: "SELECT", correct: true },
            { text: "DELETE", correct: false }
        ]
    },
    {
        question: "Which of the following is not a Java primitive data type?",
        answers: [
            { text: "int", correct: false },
            { text: "char", correct: false },
            { text: "String", correct: true },
            { text: "boolean", correct: false }
        ]
    },
    {
        question: "Which CSS property is used to make the text bold?",
        answers: [
            { text: "font-style", correct: false },
            { text: "font-weight", correct: true },
            { text: "text-decoration", correct: false },
            { text: "text-transform", correct: false }
        ]
    }
];

// Select Elements
const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0;
let score = 0;

// Start Quiz
function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

// Display Question
function showQuestion() {
    resetState();

    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;

    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");

        if (answer.correct) {
            button.dataset.correct = answer.correct;
        }

        button.addEventListener("click", selectAnswer);
        answerButtons.appendChild(button);
    });
}

// Reset Buttons
function resetState() {
    nextButton.style.display = "none";

    while (answerButtons.firstChild) {
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

// Select Answer
function selectAnswer(e) {
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";

    if (isCorrect) {
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("incorrect");
    }

    Array.from(answerButtons.children).forEach(button => {
        if (button.dataset.correct === "true") {
            button.classList.add("correct");
        }
        button.disabled = true;
    });

    nextButton.style.display = "block";
}

// Show Score
function showScore() {
    resetState();

    questionElement.innerHTML =
        `🎉 You scored ${score} out of ${questions.length}!`;

    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}

// Next Question
function handleNextButton() {
    currentQuestionIndex++;

    if (currentQuestionIndex < questions.length) {
        showQuestion();
    } else {
        showScore();
    }
}

// Next Button Click
nextButton.addEventListener("click", () => {
    if (currentQuestionIndex < questions.length - 1) {
        handleNextButton();
    } else if (currentQuestionIndex === questions.length - 1) {
        currentQuestionIndex++;
        showScore();
    } else {
        startQuiz();
    }
});

// Start the Quiz
startQuiz();