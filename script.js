
const questions = {
  islamic: [
    {
        question: "Who was the first Prophet?",
        answers: ["Prophet Muhammad ﷺ", "Prophet Adam (AS)", "Prophet Ibrahim (AS)", "Prophet Musa (AS)"],
        correct: 1
    },
    {
        question: "How many pillars of Islam are there?",
        answers: ["Three", "Four", "Five", "Six"],
        correct: 2
    },
    {
        question: "Which is the holy book of Islam?",
        answers: ["Torah", "Bible", "Quran", "Zabur"],
        correct: 2
    },
    {
        question: "In which month do Muslims fast?",
        answers: ["Shawwal", "Ramadan", "Muharram", "Rajab"],
        correct: 1
    },
    {
        question: "Where was Prophet Muhammad ﷺ born?",
        answers: ["Madinah", "Makkah", "Jerusalem", "Taif"],
        correct: 1
    },
    {
        question: "Who was the last Prophet?",
        answers: ["Prophet Musa (AS)", "Prophet Isa (AS)", "Prophet Ibrahim (AS)", "Prophet Muhammad ﷺ"],
        correct: 3
    },
    {
        question: "Which angel brought revelations to the Prophets?",
        answers: ["Mikail (AS)", "Jibreel (AS)", "Israfil (AS)", "Izraeel (AS)"],
        correct: 1
    },
    {
        question: "What is the direction Muslims face during Salah?",
        answers: ["Kaaba", "Mount Uhud", "Mount Sinai", "Masjid Nabawi"],
        correct: 0
    },
    {
        question: "Where did the first revelation come to Prophet Muhammad ﷺ?",
        answers: ["Cave Thawr", "Cave Hira", "Masjid Nabawi", "Mount Uhud"],
        correct: 1
    },
    {
        question: "How many daily obligatory prayers are there?",
        answers: ["Three", "Four", "Five", "Six"],
        correct: 2
    }
],

  math: [
    {
        question: "What is 15 + 10?",
        answers: ["20", "25", "30", "35"],
        correct: 1
    },
    {
        question: "What is 8 × 7?",
        answers: ["54", "56", "64", "48"],
        correct: 1
    },
    {
        question: "What is 100 - 45?",
        answers: ["45", "50", "55", "60"],
        correct: 2
    },
    {
        question: "What is 12 × 5?",
        answers: ["50", "55", "60", "65"],
        correct: 2
    },
    {
        question: "What is 81 ÷ 9?",
        answers: ["7", "8", "9", "10"],
        correct: 2
    },
    {
        question: "What is the square of 6?",
        answers: ["12", "24", "36", "42"],
        correct: 2
    },
    {
        question: "What is 25% of 200?",
        answers: ["25", "40", "50", "75"],
        correct: 2
    },
    {
        question: "How many sides does a hexagon have?",
        answers: ["5", "6", "7", "8"],
        correct: 1
    },
    {
        question: "What is 14 + 16?",
        answers: ["28", "30", "32", "34"],
        correct: 1
    },
    {
        question: "What is 9 × 9?",
        answers: ["72", "81", "90", "99"],
        correct: 1
    }
],

    science: [
    {
        question: "Which planet is known as the Red Planet?",
        answers: ["Earth", "Mars", "Venus", "Jupiter"],
        correct: 1
    },
    {
        question: "Which gas do plants absorb?",
        answers: ["Oxygen", "Nitrogen", "Carbon Dioxide", "Hydrogen"],
        correct: 2
    },
    {
        question: "What is the chemical formula of water?",
        answers: ["CO2", "H2O", "O2", "NaCl"],
        correct: 1
    },
    {
        question: "Which organ pumps blood in the human body?",
        answers: ["Brain", "Lungs", "Heart", "Kidney"],
        correct: 2
    },
    {
        question: "How many bones are there in an adult human body?",
        answers: ["106", "206", "306", "406"],
        correct: 1
    },
    {
        question: "What is the center of our solar system?",
        answers: ["Earth", "Moon", "Sun", "Mars"],
        correct: 2
    },
    {
        question: "Which vitamin do we get from sunlight?",
        answers: ["Vitamin A", "Vitamin B", "Vitamin C", "Vitamin D"],
        correct: 3
    },
    {
        question: "What is the boiling point of water at sea level?",
        answers: ["50°C", "75°C", "100°C", "150°C"],
        correct: 2
    },
    {
        question: "Which part of a plant absorbs water?",
        answers: ["Leaves", "Flowers", "Roots", "Stem"],
        correct: 2
    },
    {
        question: "Which force pulls objects towards Earth?",
        answers: ["Friction", "Gravity", "Magnetism", "Electricity"],
        correct: 1
    }
],

    computer: [
    {
        question: "What does HTML stand for?",
        answers: ["Hyper Text Markup Language", "High Text Machine Language", "Hyper Tool Multi Language", "Home Text Markup Language"],
        correct: 0
    },
    {
        question: "Which language is used for website styling?",
        answers: ["HTML", "CSS", "JavaScript", "Python"],
        correct: 1
    },
    {
        question: "Which language makes websites interactive?",
        answers: ["HTML", "CSS", "JavaScript", "SQL"],
        correct: 2
    },
    {
        question: "What does CSS stand for?",
        answers: ["Computer Style Sheets", "Cascading Style Sheets", "Creative Style System", "Colorful Style Sheets"],
        correct: 1
    },
    {
        question: "Which tag is used for the largest heading in HTML?",
        answers: ["<h6>", "<head>", "<h1>", "<p>"],
        correct: 2
    },
    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [".", "#", "*", "&"],
        correct: 1
    },
    {
        question: "Which company developed JavaScript?",
        answers: ["Microsoft", "Netscape", "Google", "Apple"],
        correct: 1
    },
    {
        question: "Which HTML tag creates a hyperlink?",
        answers: ["<img>", "<a>", "<p>", "<div>"],
        correct: 1
    },
    {
        question: "Which property changes text color in CSS?",
        answers: ["background", "font-size", "color", "margin"],
        correct: 2
    },
    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: ["let", "style", "design", "html"],
        correct: 0
    }
],
general: [
    {
        question: "What is the capital of Pakistan?",
        answers: ["Lahore", "Islamabad", "Karachi", "Peshawar"],
        correct: 1
    },
    {
        question: "Which is the largest ocean in the world?",
        answers: ["Atlantic", "Indian", "Pacific", "Arctic"],
        correct: 2
    },
    {
        question: "How many days are there in a leap year?",
        answers: ["365", "366", "364", "360"],
        correct: 1
    },
    {
        question: "Which country is famous for the Eiffel Tower?",
        answers: ["Italy", "France", "Germany", "Spain"],
        correct: 1
    },
    {
        question: "What is the national language of Pakistan?",
        answers: ["English", "Punjabi", "Urdu", "Sindhi"],
        correct: 2
    },
    {
        question: "Which is the largest continent?",
        answers: ["Africa", "Europe", "Asia", "Australia"],
        correct: 2
    },
    {
        question: "How many colours are there in a rainbow?",
        answers: ["Five", "Six", "Seven", "Eight"],
        correct: 2
    },
    {
        question: "Which planet is closest to the Sun?",
        answers: ["Venus", "Earth", "Mercury", "Mars"],
        correct: 2
    },
    {
        question: "What is the currency of Japan?",
        answers: ["Dollar", "Yen", "Euro", "Riyal"],
        correct: 1
    },
    {
        question: "Which is the largest mammal?",
        answers: ["Elephant", "Blue Whale", "Giraffe", "Shark"],
        correct: 1
    }
],

    english: [
    {
        question: "What is the opposite of 'Happy'?",
        answers: ["Sad", "Joyful", "Excited", "Glad"],
        correct: 0
    },
    {
        question: "What is the plural of 'Child'?",
        answers: ["Childs", "Children", "Childes", "Childrens"],
        correct: 1
    },
    {
        question: "Which word is a noun?",
        answers: ["Run", "Beautiful", "Book", "Quickly"],
        correct: 2
    },
    {
        question: "Choose the correct spelling.",
        answers: ["Beautifull", "Beutiful", "Beautiful", "Butiful"],
        correct: 2
    },
    {
        question: "What is the past tense of 'Go'?",
        answers: ["Goed", "Going", "Gone", "Went"],
        correct: 3
    },
    {
        question: "Which word is a verb?",
        answers: ["Table", "Write", "Happy", "Blue"],
        correct: 1
    },
    {
        question: "What is the opposite of 'Strong'?",
        answers: ["Powerful", "Weak", "Brave", "Active"],
        correct: 1
    },
    {
        question: "Choose the correct article: ___ apple.",
        answers: ["A", "An", "The", "No article"],
        correct: 1
    },
    {
        question: "What is the synonym of 'Big'?",
        answers: ["Tiny", "Small", "Large", "Short"],
        correct: 2
    },
    {
        question: "Which sentence is correct?",
        answers: [
            "She go to school.",
            "She going school.",
            "She goes to school.",
            "She gone to school."
        ],
        correct: 2
    }
],
};

let currentQuestions = [];
let currentIndex = 0;
let score = 0;
let timeLeft = 15;
let timerInterval;
function startQuiz(subject) {
    currentQuestions = questions[subject];
    currentIndex = 0;
    score = 0;

    document.querySelector(".hero").style.display = "none";
    document.querySelector(".subjects").style.display = "none";

    showQuestion();
}

function startTimer() {
    clearInterval(timerInterval);

    timeLeft = Number(document.getElementById("difficulty").value);

    document.getElementById("timer").innerText =
        `Time: ${timeLeft}s`;

    timerInterval = setInterval(() => {
        timeLeft--;

        document.getElementById("timer").innerText =
            `Time: ${timeLeft}s`;

        if (timeLeft <= 0) {
            clearInterval(timerInterval);
            document.getElementById("next-btn").click();
        }
    }, 1000);
}
function showQuestion() {
    const quizBox = document.querySelector(".quiz-box");
    quizBox.style.display = "block";
startTimer();
    const question = currentQuestions[currentIndex];

    document.getElementById("question-number").innerText =
        `Question ${currentIndex + 1}/${currentQuestions.length}`;
        let progress = ((currentIndex + 1) / currentQuestions.length) * 100;

document.getElementById("progress-bar").style.width =
    progress + "%";

    document.getElementById("question").innerText = question.question;

    document.getElementById("score").innerText = "";

    const answerBox = document.getElementById("answer-buttons");
    answerBox.innerHTML = "";

    question.answers.forEach((answer, index) => {
        const button = document.createElement("button");
        button.className = "answer-btn";
        button.innerText = answer;

        button.onclick = () => checkAnswer(index, button);

        answerBox.appendChild(button);
    });

    document.getElementById("next-btn").innerText = "Next Question";
}

function checkAnswer(selected, button) {
    clearInterval(timerInterval);
    const correct = currentQuestions[currentIndex].correct;
    const buttons = document.querySelectorAll(".answer-btn");

    buttons.forEach(btn => btn.disabled = true);

    if (selected === correct) {
        score++;
        button.style.backgroundColor = "#8bcf9b";
    } else {
        button.style.backgroundColor = "#f29a9a";
        buttons[correct].style.backgroundColor = "#8bcf9b";
    }
}

document.getElementById("next-btn").onclick = function () {
    if (currentIndex < currentQuestions.length - 1) {
        currentIndex++;
        showQuestion();
    } else {
    clearInterval(timerInterval);

    document.getElementById("question").innerText = "Quiz Completed!";

    document.getElementById("answer-buttons").innerHTML = "";

    document.getElementById("question-number").innerText = "Your Result";

    document.getElementById("score").innerText = "";

    let total = currentQuestions.length;
    let wrong = total - score;
    let percentage = (score / total) * 100;

    document.getElementById("result-box").style.display = "block";

    document.getElementById("total-questions").innerText =
        "Total Questions: " + total;

    document.getElementById("correct-answers").innerText =
        "Correct Answers: " + score;

    document.getElementById("wrong-answers").innerText =
        "Wrong Answers: " + wrong;

    document.getElementById("percentage").innerText =
        "Your Percentage: " + percentage + "%";

    this.style.display = "none";
}
};
document.getElementById("back-btn").onclick = function () {

    clearInterval(timerInterval);

    document.querySelector(".quiz-box").style.display = "none";

    document.querySelector(".hero").style.display = "block";

    document.querySelector(".subjects").style.display = "block";

    currentIndex = 0;
    score = 0;

};
document.getElementById("try-again-btn").onclick = function () {

    currentIndex = 0;
    score = 0;

    document.getElementById("result-box").style.display = "none";

    document.getElementById("next-btn").style.display = "block";

    showQuestion();

};
document.getElementById("start-btn").onclick = function () {

    let name = document.getElementById("student-name").value.trim();

    if (name === "") {
        alert("Please enter your name!");
        return;
    }

    document.getElementById("welcome-message").innerText =
        "Welcome, " + name + "! Let's start learning.";

    document.getElementById("student-name").style.display = "none";

    this.style.display = "none";

};