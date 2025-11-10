// Este é o novo conteúdo completo para o seu arquivo js/home.js

// TEMA - Função de alternância de tema
function inicializarTema() {
    const body = document.body;
    const mudarTema = document.getElementById('mudar-tema');
    const temaSalvo = localStorage.getItem('tema');

    // Aplicar tema salvo quando a página carrega
    if (temaSalvo === 'escuro') {
        body.classList.add('modo-escuro');
        if (mudarTema) mudarTema.textContent = 'Modo Claro';
    }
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

// Inicializa a aplicação após o DOM estar pronto
document.addEventListener('DOMContentLoaded', function () {
    
    // CHAMADA DA FUNÇÃO DE TEMA
    inicializarTema();

    // --------------------------------------------------------
    // GRÁFICOS - Seu código existente para Chart.js
    // --------------------------------------------------------
    if (document.getElementById('grafico1')) {
        new Chart(document.getElementById('grafico1'), {
            type: 'bar',
            data: {
                labels: ['Segunda', 'Terça', 'Quarta', 'Quinta', 'Sexta'],
                datasets: [{
                    label: 'VISITA AO SITE',
                    data: [12, 19, 3, 5, 2],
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

    if (document.getElementById('grafico2')) {
        new Chart(document.getElementById('grafico2'), {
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

    // --------------------------------------------------------
    // FRASES ALEATÓRIAS - Seu código existente para API
    // --------------------------------------------------------
    if (document.getElementById('frase')) {
        fetch("https://api.chucknorris.io/jokes/random")
            .then(response => response.json())
            .then(data => {
                const fraseOriginal = data.value;
                fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(fraseOriginal)}&langpair=en|pt`)
                    .then(res => res.json())
                    .then(traduzido => {
                        document.getElementById("frase").textContent = traduzido.responseData.translatedText;
                    });
            });
    }

    // --------------------------------------------------------
    // INICIALIZAÇÃO DO POPOVER DE EXCLUSÃO (NOVO CÓDIGO)
    // --------------------------------------------------------
    const popoverTriggerList = document.querySelectorAll('[data-bs-toggle="popover"]');

    if (popoverTriggerList.length > 0) {
        [...popoverTriggerList].map(popoverTriggerEl => new bootstrap.Popover(popoverTriggerEl, {
            html: true,
            container: 'body',
            content: function () {
                // 'this' refere-se ao elemento que acionou o popover
                const nome = this.getAttribute('data-cliente-nome');
                const id = this.getAttribute('data-cliente-id');
                const urlExclusao = `delete-cliente.php?id=${id}`; 

                return `
                    <p>Tem certeza que deseja excluir <strong>${nome}</strong>?</p>
                    <div class="d-flex justify-content-between">
                        <a href="${urlExclusao}" class="btn btn-danger btn-sm">Sim, Excluir</a>
                        
                        <button class="btn btn-secondary btn-sm" onclick="this.closest('.popover').remove()">Cancelar</button>
                    </div>
                `;
            }
        }));
    }
});