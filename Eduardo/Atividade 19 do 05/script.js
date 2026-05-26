// Seleciona os elementos principais
const btnMenu = document.querySelector('.btn-menu');
const body = document.body;

// 1. Cria a div 'hamburger' dinamicamente (para o seu CSS de linhas funcionar)
const hamburger = document.createElement('span');
hamburger.classList.add('hamburger');
btnMenu.appendChild(hamburger);

// 2. Função para alternar o menu
function toggleMenu(event) {
    // Evita comportamentos estranhos em dispositivos touch
    if (event.type === 'touchstart') event.preventDefault();

    // Alterna a classe no body (conforme pede o seu CSS)
    body.classList.toggle('menu-active');

    // Lógica de acessibilidade (Aria)
    const active = body.classList.contains('menu-active');
    btnMenu.setAttribute('aria-expanded', active);
    
    if (active) {
        btnMenu.setAttribute('aria-label', 'Fechar Menu');
    } else {
        btnMenu.setAttribute('aria-label', 'Abrir Menu');
    }
}

// 3. Adiciona os eventos de clique e touch
btnMenu.addEventListener('click', toggleMenu);
btnMenu.addEventListener('touchstart', toggleMenu);

// 4. Bônus: Fechar o menu ao clicar em qualquer link lá dentro
const links = document.querySelectorAll('.menu a');
links.forEach(link => {
    link.addEventListener('click', () => {
        body.classList.remove('menu-active');
    });
});