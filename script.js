const botao = document.getElementById('botao-mudar');
const titulo = document.getElementById('titulo');

botao.addEventListener('click', function() {
    const nome = prompt('Qual é o seu nome?');
    
    if (nome && nome.trim() !== '') {
        titulo.textContent = `Hello, ${nome}!`;
    } else {
        titulo.textContent = 'Hello, World!';
    }
});
