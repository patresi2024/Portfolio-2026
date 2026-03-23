// ===== SCRIPT PRINCIPAL DO PORTFÓLIO =====

// Aguarda o carregamento completo do DOM
document.addEventListener('DOMContentLoaded', function() {
    // 1. MENU RESPONSIVO (hamburger)
    const hamburger = document.getElementById('hamburger');
    const menu = document.getElementById('menu');

    if (hamburger && menu) {
        hamburger.addEventListener('click', function() {
            menu.classList.toggle('show'); // mostra/esconde o menu
        });
    }

    // 2. DESTACAR LINK ATIVO NO MENU BASEADO NA PÁGINA ATUAL
    const currentPage = window.location.pathname.split('/').pop(); // ex: "sobre.html"
    const menuLinks = document.querySelectorAll('.menu a');

    menuLinks.forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active'); // remove classe de outros (caso necessário)
        }
    });

    // 3. ALTERNÂNCIA DE TEMA (claro/escuro)
    const themeToggle = document.getElementById('theme-toggle');
    if (themeToggle) {
        // Verifica se há preferência salva no localStorage
        const savedTheme = localStorage.getItem('theme');
        if (savedTheme === 'dark') {
            document.body.classList.add('dark-theme');
        }

        themeToggle.addEventListener('click', function() {
            document.body.classList.toggle('dark-theme');
            // Salva a preferência
            if (document.body.classList.contains('dark-theme')) {
                localStorage.setItem('theme', 'dark');
            } else {
                localStorage.setItem('theme', 'light');
            }
        });
    }

    // 4. VALIDAÇÃO DO FORMULÁRIO DE CONTATO (apenas na página contato.html)
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(event) {
            event.preventDefault(); // impede o envio real

            // Obtém os valores dos campos
            const nome = document.getElementById('nome').value.trim();
            const email = document.getElementById('email').value.trim();
            const mensagem = document.getElementById('mensagem').value.trim();

            // Validação de campos vazios
            if (nome === '' || email === '' || mensagem === '') {
                alert('Por favor, preencha todos os campos.');
                return;
            }

            // Validação de formato de e-mail (expressão regular simples)
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(email)) {
                alert('Por favor, insira um e-mail válido (ex: usuario@dominio.com).');
                return;
            }

            // Se tudo estiver válido, simula envio
            alert('Mensagem enviada com sucesso!');

            // Limpa os campos do formulário
            contactForm.reset();
        });
    }

    // 5. FECHAR O MENU MOBILE AO CLICAR EM UM LINK (opcional, melhora usabilidade)
    menuLinks.forEach(link => {
        link.addEventListener('click', function() {
            if (menu.classList.contains('show')) {
                menu.classList.remove('show');
            }
        });
    });
});