// Menu Mobile
const menuBtn = document.querySelector('.menu-btn');
const navLinks = document.querySelector('.nav-links');

menuBtn.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-links li a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Efeito de Digitação (Typewriter) no nome
const textElement = document.querySelector('.glitch');
const textToType = textElement.getAttribute('data-text');
textElement.innerText = '';

let i = 0;
function typeWriter() {
    if (i < textToType.length) {
        textElement.innerHTML += textToType.charAt(i);
        i++;
        setTimeout(typeWriter, 100); // Velocidade da digitação
    }
}

// Inicia a digitação após um pequeno atraso
setTimeout(typeWriter, 1000);

// Animação ao rolar a página (Intersection Observer)
const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add('show');
        } else {
            // Se quiser que a animação repita ao subir e descer, remova o comentário abaixo
            // entry.target.classList.remove('show');
        }
    });
});

const hiddenElements = document.querySelectorAll('.project-card, .about-content');
hiddenElements.forEach((el) => observer.observe(el));

// Adicionar classe CSS para animação de scroll via JS
const styleSheet = document.createElement("style");
styleSheet.innerText = `
    .project-card, .about-content {
        opacity: 0;
        transform: translateY(50px);
        transition: all 1s ease;
    }
    .show {
        opacity: 1;
        transform: translateY(0);
    }
`;
document.head.appendChild(styleSheet);