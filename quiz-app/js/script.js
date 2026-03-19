// JavaScript code for the quiz application

// Array of questions for the quiz
const questions = [
    {
        question: "What does 'var' declare in JavaScript?",
        options: ["A variable", "A function", "An object", "An array"],
        answer: 0
    },
    {
        question: "Which of the following is a JavaScript data type?",
        options: ["String", "Number", "Boolean", "All of the above"],
        answer: 3
    },
    {
        question: "What is the correct syntax to create a function in JavaScript?",
        options: ["function myFunction()", "function:myFunction()", "myFunction: function()", "create myFunction()"],
        answer: 0
    },
    {
        question: "How do you write an array in JavaScript?",
        options: ["var arr = []", "var arr = ()", "var arr = {}", "var arr = <>"],
        answer: 0
    },
    {
        question: "Which operator is used to assign a value to a variable?",
        options: ["=", "==", "===", "=>"],
        answer: 0
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Function to load the current question
function loadQuestion() {
    const questionContainer = document.getElementById('question');
    const optionsContainer = document.getElementById('options');
    const currentQuestion = questions[currentQuestionIndex];

    questionContainer.textContent = currentQuestion.question;
    optionsContainer.innerHTML = '';

    currentQuestion.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.textContent = option;
        button.classList.add('option-button');
        button.addEventListener('click', () => checkAnswer(index));
        optionsContainer.appendChild(button);
    });
}

// Function to check the selected answer
function checkAnswer(selectedIndex) {
    if (selectedIndex === questions[currentQuestionIndex].answer) {
        score++;
    }
    currentQuestionIndex++;
    if (currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showScore();
    }
}

// Function to display the total score
function showScore() {
    const quizContainer = document.getElementById('quiz-container');
    quizContainer.innerHTML = `<h2>Your score: ${score} out of ${questions.length}</h2>`;
    const restartButton = document.createElement('button');
    restartButton.textContent = 'Restart Quiz';
    restartButton.addEventListener('click', restartQuiz);
    quizContainer.appendChild(restartButton);
}

// Function to restart the quiz
function restartQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    loadQuestion();
}

// Initialize the quiz
loadQuestion();