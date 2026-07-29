const levels = [
    {
        levelText: "NIVEL 1",
        question: "¿Dónde fue nuestro primer beso?",
        correct: "Cancha de la Poli",
        options: ["En la cafetería", "Cancha de la Poli", "En el parque", "En el bus"],
        badge: "Primer recuerdo desbloqueado 💚",
        icon: "🍦",
        title: "Sorpresa: Un helado",
        msg: '"Un pequeño detalle, pero un momento que siempre voy a recordar."'
    },
    {
        levelText: "NIVEL 2",
        question: "¿Qué fue lo primero que te compré cuando nos conocimos?",
        correct: "Helado",
        options: ["Un café", "Helado", "Un chocolate", "Una empanada"],
        badge: "Segundo recuerdo desbloqueado ✨",
        icon: "🍲",
        title: "Sorpresa: Un encebollado",
        msg: '"Los mejores momentos no siempre necesitan ser grandes, solo necesitan ser contigo."'
    },
    {
        levelText: "NIVEL 3",
        question: "Cuando nos besábamos en la universidad, ¿en qué lugar escribimos nuestras iniciales?",
        correct: "Abajo del teatro",
        options: ["En una banca", "Abajo del teatro", "En un árbol", "En el aula"],
        badge: "Último recuerdo desbloqueado 💚",
        icon: "✨",
        title: "Sorpresa: Una cita misteriosa",
        msg: '"Hay lugares que guardan historias que solo nosotros conocemos."'
    }
];

let currentLevel = 0;

function renderQuiz() {
    const qData = levels[currentLevel];
    document.getElementById('levelTag').innerText = qData.levelText;
    document.getElementById('questionTitle').innerText = qData.question;
    document.getElementById('errorMsg').classList.add('hidden');

    const optionsContainer = document.getElementById('optionsContainer');
    optionsContainer.innerHTML = '';

    qData.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.classList.add('opt-btn');
        btn.innerText = opt;
        btn.onclick = () => checkAnswer(opt);
        optionsContainer.appendChild(btn);
    });
}

function checkAnswer(selected) {
    const qData = levels[currentLevel];
    if (selected === qData.correct) {
        document.getElementById('quizCard').classList.add('hidden');
        
        document.getElementById('rewardBadge').innerText = qData.badge;
        document.getElementById('rewardIcon').innerText = qData.icon;
        document.getElementById('rewardTitle').innerText = qData.title;
        document.getElementById('rewardMsg').innerText = qData.msg;
        
        document.getElementById('rewardCard').classList.remove('hidden');
        
        for (let i = 0; i < 15; i++) {
            setTimeout(createHeart, i * 100);
        }
    } else {
        document.getElementById('errorMsg').classList.remove('hidden');
    }
}

function nextQuestion() {
    currentLevel++;
    document.getElementById('rewardCard').classList.add('hidden');

    if (currentLevel < levels.length) {
        document.getElementById('quizCard').classList.remove('hidden');
        renderQuiz();
    } else {
        document.getElementById('mysteryCard').classList.remove('hidden');
    }
}

function openGift() {
    const gift = document.getElementById('giftBox');
    gift.style.animation = "openAnim 1.2s forwards";

    setTimeout(() => {
        document.getElementById('mysteryCard').classList.add('hidden');
        document.getElementById('finalCard').classList.remove('hidden');
        
        for (let i = 0; i < 35; i++) {
            setTimeout(createHeart, i * 100);
        }
    }, 1200);
}

function createHeart() {
    const heart = document.createElement('div');
    heart.classList.add('floating-heart');
    heart.innerText = ['💚', '✨', '🍦', '🍲', '💕'][Math.floor(Math.random() * 5)];
    heart.style.left = Math.random() * 100 + 'vw';
    heart.style.animationDuration = Math.random() * 2 + 2 + 's';
    document.body.appendChild(heart);

    setTimeout(() => {
        heart.remove();
    }, 4000);
}

renderQuiz();
