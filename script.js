// ==========================================
// 1. REPRODUCTOR DE MÚSICA (Arriba)
// ==========================================
const audio = new Audio("https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808fbf07a.mp3?filename=lofi-study-112191.mp3");
audio.loop = true;
audio.volume = 0.5;

const playBtn = document.getElementById("playBtn");
const playIcon = document.getElementById("playIcon");
let isPlaying = false;

playBtn.addEventListener("click", () => {
    if (isPlaying) {
        audio.pause();
        playIcon.classList.remove("fa-pause");
        playIcon.classList.add("fa-music");
        playBtn.style.animation = "superPulse 2s infinite ease-in-out"; 
        isPlaying = false;
    } else {
        audio.play().then(() => {
            playIcon.classList.remove("fa-music");
            playIcon.classList.add("fa-pause");
            playBtn.style.animation = "none"; 
            playBtn.style.borderColor = "var(--celeste-dark)";
            isPlaying = true;
        }).catch(error => {
            console.error("Audio bloqueado:", error);
            alert("Asegúrate de tener el volumen encendido para escuchar la música.");
        });
    }
});

// ==========================================
// 2. FLECHA DESLIZAR (Scroll suave)
// ==========================================
document.getElementById("scrollBtn").addEventListener("click", () => {
    window.scrollBy({ 
        top: window.innerHeight * 0.85, 
        behavior: "smooth" 
    });
});

// ==========================================
// 3. EFECTO: PÉTALOS TRANSLÚCIDOS
// ==========================================
function createPetals() {
    const container = document.getElementById('petals-container');
    const colors = ['pink', 'lilac', 'purple']; 
    
    for (let i = 0; i < 28; i++) {
        let petal = document.createElement('div');
        
        let randomColor = colors[Math.floor(Math.random() * colors.length)];
        petal.classList.add('petal', randomColor);
        
        petal.style.left = Math.random() * 100 + 'vw';
        
        let fallDuration = Math.random() * 7 + 7;
        petal.style.animationDuration = fallDuration + 's, 3s'; 
        
        let randomDelay = (Math.random() * fallDuration) * -1;
        petal.style.animationDelay = randomDelay + 's, 0s';
        
        container.appendChild(petal);
    }
}

window.onload = createPetals;

// ==========================================
// 4. CONTADOR REGRESIVO (5:30 PM)
// ==========================================
const countDownDate = new Date("May 2, 2026 17:30:00").getTime(); 

const timerInterval = setInterval(function() {
    const now = new Date().getTime();
    const distance = countDownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    document.getElementById("days").innerHTML = days < 10 ? "0" + days : days;
    document.getElementById("hours").innerHTML = hours < 10 ? "0" + hours : hours;
    document.getElementById("minutes").innerHTML = minutes < 10 ? "0" + minutes : minutes;
    document.getElementById("seconds").innerHTML = seconds < 10 ? "0" + seconds : seconds;

    if (distance < 0) {
        clearInterval(timerInterval);
        document.getElementById("countdown").innerHTML = "<h3 style='color: var(--celeste-dark); font-size: 1.2rem; font-family: var(--font-title);'>¡EL DÍA HA LLEGADO!</h3>";
    }
}, 1000);

// ==========================================
// 5. ANIMACIONES DE SCROLL
// ==========================================
const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.15 
};

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target); 
        }
    });
}, observerOptions);

document.querySelectorAll('.fade-in').forEach(section => {
    observer.observe(section);
});