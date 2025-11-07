const DIV_GRAF1 = document.getElementById('grafico1');
const DIV_GRAF2 = document.getElementById('grafico2');

new Chart(DIV_GRAF1, {
    type: 'bar',
    data: {
      labels: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'],
      datasets: [{
        label: 'VISITA AO SITE',
        data: [12, 19, 3, 5, 2, 3],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

new Chart(DIV_GRAF2, {
    type: 'line',
    data: {
      labels: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'],
      datasets: [{
        label: 'VISITA AO SITE',
        data: [12, 19, 3, 5, 7],
        borderWidth: 1
      }]
    },
    options: {
      scales: {
        y: {
          beginAtZero: true
        }
      }
    }
  });

  //FRASES ALEATÓRIAS
fetch("https://api.chucknorris.io/jokes/random")
  .then(response => response.json())
  .then(data => {
    document.getElementById("frase").textContent = data.value;
  })





// --- 1. VERIFICAR E APLICAR TEMA SALVO AO CARREGAR A PÁGINA ---

const body = document.body;
const mudarTema = document.getElementById('mudar-tema');
const temaSalvo = localStorage.getItem('tema');

if (temaSalvo === 'escuro') {
    body.classList.add('modo-escuro');
    mudarTema.textContent = 'Modo Claro';
}
// --- 2. ADICIONAR FUNCIONALIDADE AO CLIQUE DO BOTÃO ---
mudarTema.addEventListener('click', () => {
    // Alterna a classe (como você já fazia)
    body.classList.toggle('modo-escuro');

    // Mudar o nome do botão
    if (body.classList.contains('modo-escuro')) {
        mudarTema.textContent = 'Modo Claro';
        
        // NOVO: SALVA a preferência como 'escuro'
        localStorage.setItem('tema', 'escuro'); 
    } else {
        mudarTema.textContent = 'Modo Escuro';
        
        // NOVO: SALVA a preferência como 'claro'
        localStorage.setItem('tema', 'claro');
    }
});