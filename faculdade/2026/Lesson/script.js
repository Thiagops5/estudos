/**
 * VINCI ENGINE - Agência Lesson Interaction Logic
 * Redirecionamento Inteligente para WhatsApp
 */

document.addEventListener('DOMContentLoaded', () => {
    
    // 1. Sticky Navbar com Efeito Glassmorphism
    const navbar = document.getElementById('navbar');
    
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // 2. Lógica de Captura e Redirecionamento
    const form = document.getElementById('leadForm');
    const submitBtn = document.getElementById('submitBtn');
    const btnText = submitBtn.querySelector('span');
    const btnLoader = document.getElementById('btnLoader');

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        // Captura dos dados do formulário
        const nome = document.getElementById('name').value;
        const email = document.getElementById('email').value;
        const faturamento = document.getElementById('faturamento').value;

        // UI Feedback: Iniciando processamento
        btnText.style.opacity = '0';
        btnLoader.style.display = 'block';
        submitBtn.style.pointerEvents = 'none';

        // Simulação de processamento rápido antes do redirecionamento
        setTimeout(() => {
            // Configuração do WhatsApp
            const numeroTelefone = "5544991125940";
            const mensagemInicial = `Olá Agência Lesson! Acabei de solicitar uma auditoria pelo site.\n\n` +
                                    `*Dados do Lead:*\n` +
                                    `• *Nome:* ${nome}\n` +
                                    `• *E-mail:* ${email}\n` +
                                    `• *Faturamento:* ${faturamento}`;

            // Criação da URL final formatada
            const whatsappUrl = `https://wa.me/${numeroTelefone}?text=${encodeURIComponent(mensagemInicial)}`;

            // UI Feedback: Sucesso
            btnLoader.style.display = 'none';
            btnText.style.opacity = '1';
            btnText.textContent = 'Redirecionando...';
            submitBtn.style.background = '#10B981';

            // Redirecionamento após 1 segundo para o usuário ver o feedback
            setTimeout(() => {
                window.location.href = whatsappUrl;
            }, 1000);

        }, 1200);
    });

    // 3. Scroll Reveal Animations (Intersection Observer)
    const observerOptions = {
        root: null,
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-visible');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const elementsToAnimate = document.querySelectorAll('.fade-up-scroll');
    elementsToAnimate.forEach(el => observer.observe(el));
});