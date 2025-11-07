// FRASES ALEATÓRIAS
fetch("https://api.chucknorris.io/jokes/random")
  .then(response => response.json())
  .then(data => {
    const fraseOriginal = data.value;
    // Chama a API de Tradução MyMemory
    fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(fraseOriginal)}&langpair=en|pt`)
      .then(res => res.json())
      .then(traduzido => {
        document.getElementById("frase").textContent = traduzido.responseData.translatedText;
      });
  });

// FUNÇÃO PARA GERENCIAR O TEMA
function inicializarTema() {
    const body = document.body;
    const mudarTema = document.getElementById('mudar-tema');
    const temaSalvo = localStorage.getItem('tema');

    // Adiciona funcionalidade apenas se o botão existir
    if (mudarTema) {
        mudarTema.addEventListener('click', () => {
            body.classList.toggle('modo-escuro');

            if (body.classList.contains('modo-escuro')) {
                mudarTema.textContent = 'Modo Claro';
                localStorage.setItem('tema', 'escuro');
            } else {
                mudarTema.textContent = 'Modo Escuro';
                localStorage.setItem('tema', 'claro');
            }
        });
    }
}

// GRÁFICOS (mantido igual)
const DIV_GRAF1 = document.getElementById('grafico1');
const DIV_GRAF2 = document.getElementById('grafico2');

if (DIV_GRAF1) {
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
}

if (DIV_GRAF2) {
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
}

// INICIALIZA O TEMA QUANDO O DOCUMENTO CARREGAR
document.addEventListener('DOMContentLoaded', inicializarTema);

// Fallback para caso o DOM já esteja carregado
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', inicializarTema);
} else {
    inicializarTema();
}