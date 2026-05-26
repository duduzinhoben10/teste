
const btnTheme = document.querySelector('#btn-theme');
const btnAdicionar = document.querySelector('#btn-adicionar');
const inputNome = document.querySelector('#input-nome');
const inputTexto = document.querySelector('#input-texto');
const containerCards = document.querySelector('#container-cards');


btnTheme.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
});


btnAdicionar.addEventListener('click', () => {
    
    const nome = inputNome.value;
    const texto = inputTexto.value;


    if (nome === '' || texto === '') {
        alert("Por favor, preencha todos os campos!");
        return;
    }

  
    const novoCard = document.createElement('div');
    novoCard.classList.add('card');

 
    novoCard.innerHTML = `
        <h3>${nome}</h3>
        <p>${texto}</p>
    `;

  
    containerCards.appendChild(novoCard);

  
    inputNome.value = '';
    inputTexto.value = '';
});