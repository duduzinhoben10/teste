document.addEventListener('DOMContentLoaded', () => {
    console.log("Script carregado com sucesso!");

    // --- 1. MENU MOBILE ---
    const menuBtn = document.querySelector('.menu-btn');
    const menu = document.querySelector('.menu');

    if (menuBtn && menu) {
        menuBtn.addEventListener('click', () => {
            menu.classList.toggle('active');
            console.log("Menu clicado!");
        });
    }

    // --- 2. PESQUISA ---
    const inputPesquisa = document.querySelector('.pesquisa input');
    const botaoPesquisa = document.querySelector('.pesquisa button');

    function dispararPesquisa() {
        const valor = inputPesquisa.value.trim();
        if (valor !== "") {
            alert("Você pesquisou por: " + valor);
            inputPesquisa.value = "";
        } else {
            alert("Digite algo para pesquisar!");
        }
    }

    if (botaoPesquisa) {
        botaoPesquisa.addEventListener('click', (e) => {
            e.preventDefault(); // Impede a página de recarregar
            dispararPesquisa();
        });
    }

    // Pesquisar ao apertar Enter
    inputPesquisa.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            dispararPesquisa();
        }
    });
});