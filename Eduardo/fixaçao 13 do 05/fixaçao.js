// --- Exercício 1: A Calculadora de Boas-Vindas ---
const saudarUsuario = (nome) => `Olá, ${nome}, seja bem vindo ao curso de web Design!`;

function ex1() {
    let nome = prompt("Qual é o seu nome?");
    if (nome) {
        alert(saudarUsuario(nome));
    }
}

// --- Exercício 2: Conversor de Medidas ---
var taxaConversao = 1.609; // Variável global

function ex2() {
    let milhas = prompt("Digite o valor em milhas:");
    if (milhas) {
        let km = milhas * taxaConversao;
        alert(`${milhas} milhas equivalem a ${km.toFixed(3)} quilómetros.`);
    }
}

// --- Exercício 3: Verificador de Maioridade ---
function ex3() {
    let idade = prompt("Qual é a sua idade?");
    if (idade) {
        let maioridade = idade >= 18; // Retorna true ou false
        alert("É maior de idade? " + maioridade);
    }
}

// --- Exercício 4: Calculadora de Preços ---
function calcularPreco(preco, desconto = 10) {
    const valorDesconto = preco * (desconto / 100);
    return preco - valorDesconto;
}

function ex4() {
    let preco = prompt("Digite o preço do produto:");
    let desc = prompt("Digite a % de desconto (ou deixe vazio para 10%):");
    
    if (preco) {
        let resultado;
        if (desc === "" || desc === null) {
            resultado = calcularPreco(Number(preco));
        } else {
            resultado = calcularPreco(Number(preco), Number(desc));
        }
        alert("O preço final com desconto é: " + resultado.toFixed(2));
    }
}

// --- Exercício 5: O Manipulador de Texto ---
function ex5() {
    let texto = prompt("Digite uma palavra ou frase:");
    if (texto) {
        let objeto = {
            maiusculas: texto.toUpperCase(),
            minusculas: texto.toLowerCase(),
            contagem: texto.length
        };
        
        // Exibe o conteúdo do objeto de forma legível
        alert(`Resultados para: "${texto}"\n\n` +
              `MAIÚSCULAS: ${objeto.maiusculas}\n` +
              `minúsculas: ${objeto.minusculas}\n` +
              `Total de caracteres: ${objeto.contagem}`);
        
        console.log("Objeto gerado:", objeto);
    }
}