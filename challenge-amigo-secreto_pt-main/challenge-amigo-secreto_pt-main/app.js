let input = document.getElementById('amigo');
let listaAmigos = document.getElementById('listaAmigos');
let resultado = document.getElementById('resultado');

let nomes = [];


function adicionarAmigo() {
    let nome = input.value.trim();

    
    if (nome === '') {
        alert('Por favor, digite um nome válido.');
        return;
    }

   
    nomes.push(nome);

    
    let item = document.createElement('li');
    item.textContent = nome;
    listaAmigos.appendChild(item);

    
    input.value = '';
    input.focus();
}


function sortearAmigo() {
    
    if (nomes.length === 0) {
        alert('Adicione pelo menos um nome antes de sortear.');
        return;
    }

    
    resultado.innerHTML = '';

    
    let indiceSorteado = Math.floor(Math.random() * nomes.length);
    let nomeSorteado = nomes[indiceSorteado];

    
    let itemResultado = document.createElement('li');
    itemResultado.textContent = `🎉 O amigo sorteado é: ${nomeSorteado}`;
    resultado.appendChild(itemResultado);
}
