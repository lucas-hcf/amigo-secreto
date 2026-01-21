let amigos = [];


function adicionar() {
    let amigo = document.getElementById('nome-amigo').value;
    let lista = document.getElementById('lista-amigos');

    if (amigo === '' || amigos.includes(amigo)) {
        alert('Por favor, insira um nome válido.');
        return;
    } 

    amigos.push(amigo);
    
    if (lista.textContent === '') {
        lista.textContent = amigo;
        
    } else {
        lista.textContent = lista.textContent + ", " + amigo;
    }

    document.getElementById('nome-amigo').value = '';

    atualizarLista();
    atualizarSorteio();

}

function sortear() {
    if (amigos.length < 2) {
        alert('Adicione pelo menos dois amigos para realizar o sorteio.');
        return;
    }

    embaralha(amigos);
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
    for (let i = 0; i < amigos.length; i++) {
        if (i == amigos.length - 1) {
            sorteio.innerHTML = sorteio.innerHTML + `<p>${amigos[i]} --> ${amigos[0]}</p>`;
        } else {
            sorteio.innerHTML = sorteio.innerHTML + `<p>${amigos[i]} --> ${amigos[i + 1]}</p>`;
        }
    }
}

function embaralha(lista) {
    for (let i = lista.length; i; i--) {
        const indiceAleatorio = Math.floor(Math.random() * i);
        [lista[i - 1], lista[indiceAleatorio]] = [lista[indiceAleatorio], lista[i - 1]];
    }
}

function reiniciar() {
    amigos = [];
    document.getElementById('lista-sorteio').innerHTML = '';
    document.getElementById('lista-amigos').textContent = '';
}

function excluirAmigo(index) {
    amigos.splice(index, 1);
    atualizarLista();
    atualizarSorteio();
}

function atualizarSorteio() {
    let sorteio = document.getElementById('lista-sorteio');
    sorteio.innerHTML = '';
}

function atualizarLista() {
    let lista = document.getElementById('lista-amigos');
    lista.innerHTML = '';


    for (let i = 0; i < amigos.length; i++) {
        let paragrafo = document.createElement('p');
        paragrafo.textContent = amigos[i];
       
        paragrafo.addEventListener('click', function() {
            excluirAmigo(i);
        });

        lista.appendChild(paragrafo);
    }
}