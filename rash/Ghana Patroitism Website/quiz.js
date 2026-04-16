/**
 * Ghana Patriotism Quiz
 * Fun and educational quiz for youth
 */

const quizData = [
    {
        question: "Which landmark was built by the Portuguese in 1482 and is the oldest European building in Sub-Saharan Africa?",
        options: ["Cape Coast Castle", "Elmina Castle", "Osu Castle", "Kakum National Park"],
        correct: 1,
        category: "Landmarks"
    },
    {
        question: "What year did Ghana become the first African country to gain independence?",
        options: ["1947", "1957", "1967", "1977"],
        correct: 1,
        category: "Patriotism"
    },
    {
        question: "Which UNESCO World Heritage Site serves as a powerful reminder of our ancestors' resilience?",
        options: ["Kakum National Park", "Elmina Castle", "Manhyia Palace", "Wli Waterfalls"],
        correct: 1,
        category: "Heritage"
    },
    {
        question: "What do the colors of the Ghana flag represent?",
        options: ["Peace, Unity, Freedom", "Gold, Green, Blood", "Hope, Nature, Courage", "Independence, Prosperity, Unity"],
        correct: 0,
        category: "Patriotism"
    },
    {
        question: "Which castle served as the seat of British administration until 1877?",
        options: ["Elmina Castle", "Osu Castle", "Cape Coast Castle", "Fort Amsterdam"],
        correct: 2,
        category: "Landmarks"
    },
    {
        question: "What is the significance of the Adinkra symbol 'Sankofa'?",
        options: ["Go forward", "Return and fetch your roots", "Never give up", "Stay united"],
        correct: 1,
        category: "Heritage"
    },
    {
        question: "Who led Ghana to independence as the first African country?",
        options: ["John Dramani Mahama", "Kwame Nkrumah", "Jerry Rawlings", "Nana Addo Dankwa Akufo-Addo"],
        correct: 1,
        category: "Patriotism"
    },
    {
        question: "Kente cloth is traditionally woven by which ethnic group?",
        options: ["Ewe", "Ga", "Ashanti", "Mole-Dagbon"],
        correct: 2,
        category: "Heritage"
    },
    {
        question: "What does the 'Door of No Return' at Elmina Castle now symbolize?",
        options: ["Pain and sorrow", "Door of Return for diaspora", "End of slave trade", "Museum entrance"],
        correct: 1,
        category: "Patriotism"
    },
    {
        question: "Which festival celebrates the harvest and unity among the Ga people?",
        options: ["Homowo", "Akwasidae", "Aboakyir", "Odwira"],
        correct: 0,
        category: "Heritage"
    },
    {
        question: "What was the Year of Return in Ghana?",
        options: ["2017", "2018", "2019", "2020"],
        correct: 2,
        category: "Patriotism"
    },
    {
        question: "Which national park is famous for its Canopy Walkway?",
        options: ["Mole National Park", "Kakum National Park", "Bui National Park", "Digya National Park"],
        correct: 1,
        category: "Landmarks"
    },
    {
        question: "What is the patriotic connection of wearing Kente cloth?",
        options: ["Just for fashion", "Shows pride in Ghanaian identity", "Wedding only", "Funerals only"],
        correct: 1,
        category: "Heritage"
    },
    {
        question: "Who built the Kwame Nkrumah Mausoleum in memory of?",
        options: ["Ghana's first president", "A famous king", "A colonial governor", "A slave trader"],
        correct: 0,
        category: "Landmarks"
    },
    {
        question: "What does patriotism mean for Ghana's youth?",
        options: ["Being proud without action", "Preserving culture and building nation", "Only celebrating holidays", "Living abroad"],
        correct: 1,
        category: "Patriotism"
    }
];

let currentQuestion = 0;
let score = 0;
let correctCount = 0;
let wrongCount = 0;
let shuffledQuestions = [];

function shuffleArray(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

function startQuiz() {
    shuffledQuestions = shuffleArray([...quizData]).slice(0, 10);
    currentQuestion = 0;
    score = 0;
    correctCount = 0;
    wrongCount = 0;
    
    document.getElementById('welcome').style.display = 'none';
    document.getElementById('result').style.display = 'none';
    document.getElementById('quiz').style.display = 'block';
    
    document.getElementById('totalQ').textContent = shuffledQuestions.length;
    showQuestion();
}

function showQuestion() {
    const q = shuffledQuestions[currentQuestion];
    
    document.getElementById('currentQ').textContent = currentQuestion + 1;
    document.getElementById('progress').style.width = ((currentQuestion + 1) / shuffledQuestions.length * 100) + '%';
    document.getElementById('score').textContent = score;
    
    document.getElementById('questionText').textContent = q.question;
    
    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';
    
    const letters = ['A', 'B', 'C', 'D'];
    
    q.options.forEach((option, index) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.innerHTML = `<span class="option-letter">${letters[index]}</span> ${option}`;
        btn.onclick = () => selectAnswer(index, btn);
        optionsContainer.appendChild(btn);
    });
}

function selectAnswer(selectedIndex, btn) {
    const q = shuffledQuestions[currentQuestion];
    const options = document.querySelectorAll('.option-btn');
    
    options.forEach(opt => {
        opt.classList.add('revealed');
        opt.onclick = null;
    });
    
    if (selectedIndex === q.correct) {
        btn.classList.add('correct');
        score += 10;
        correctCount++;
        
        confettiEffect();
    } else {
        btn.classList.add('wrong');
        options[q.correct].classList.add('correct');
        wrongCount++;
    }
    
    document.getElementById('score').textContent = score;
    
    setTimeout(() => {
        currentQuestion++;
        if (currentQuestion < shuffledQuestions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 1500);
}

function confettiEffect() {
    const colors = ['#FFD700', '#228B22', '#ffffff'];
    
    for (let i = 0; i < 30; i++) {
        const confetti = document.createElement('div');
        confetti.style.cssText = `
            position: fixed;
            width: 10px;
            height: 10px;
            background: ${colors[Math.floor(Math.random() * colors.length)]};
            left: ${Math.random() * 100}vw;
            top: -10px;
            border-radius: 50%;
            animation: fall ${Math.random() * 2 + 1}s linear forwards;
            z-index: 1000;
        `;
        document.body.appendChild(confetti);
        
        setTimeout(() => confetti.remove(), 3000);
    }
}

function showResult() {
    document.getElementById('quiz').style.display = 'none';
    document.getElementById('result').style.display = 'flex';
    
    document.getElementById('finalScore').textContent = score;
    document.getElementById('correctCount').textContent = correctCount;
    document.getElementById('wrongCount').textContent = wrongCount;
    
    const trophy = document.getElementById('trophy');
    const message = document.getElementById('resultMessage');
    
    if (score >= 80) {
        trophy.textContent = '🏆';
        message.textContent = 'Amazing! You are a true Ghanaian patriot! Your knowledge of our heritage and landmarks is impressive! 🇬🇭';
    } else if (score >= 50) {
        trophy.textContent = '⭐';
        message.textContent = 'Great job! You know quite a bit about Ghana. Keep learning about our amazing heritage and landmarks!';
    } else {
        trophy.textContent = '📚';
        message.textContent = 'Keep exploring! Ghana has a rich heritage and landmarks to discover. Try again to learn more!';
    }
}

function retryQuiz() {
    document.getElementById('result').style.display = 'none';
    document.getElementById('welcome').style.display = 'flex';
}

function shareResult() {
    const scoreText = `I scored ${score}/100 on the Ghana Patriotism Quiz! Test your knowledge of Ghana's heritage and landmarks! 🇬🇭`;
    alert(scoreText);
}

document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    const style = document.createElement('style');
    style.textContent = `
        @keyframes fall {
            to {
                transform: translateY(100vh) rotate(720deg);
            }
        }
    `;
    document.head.appendChild(style);
});

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileMenu = document.querySelector('.mobile-menu');
    
    if (hamburger && mobileMenu) {
        hamburger.addEventListener('click', (e) => {
            e.preventDefault();
            mobileMenu.classList.toggle('active');
            hamburger.classList.toggle('active');
        });

        const links = mobileMenu.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('active');
            });
        });

        document.addEventListener('click', (e) => {
            if (!hamburger.contains(e.target) && !mobileMenu.contains(e.target)) {
                mobileMenu.classList.remove('active');
                hamburger.classList.remove('active');
            }
        });
    }
}