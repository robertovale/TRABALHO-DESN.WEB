document.addEventListener('DOMContentLoaded', function () {

    // --- LÓGICA DE TEMA (MODO ESCURO) SIMPLIFICADA ---
    const body = document.body;
    const mudarTema = document.getElementById('mudar-tema');
    const temaSalvo = localStorage.getItem('tema');

    const toggleTheme = () => {
        body.classList.toggle('modo-escuro');
        const isDarkMode = body.classList.contains('modo-escuro');
        mudarTema.textContent = isDarkMode ? 'Modo Claro' : 'Modo Escuro';
        localStorage.setItem('tema', isDarkMode ? 'escuro' : 'claro');
    };

    if (temaSalvo === 'escuro') {
        body.classList.add('modo-escuro');
        if (mudarTema) mudarTema.textContent = 'Modo Claro';
    }

    if (mudarTema) {
        mudarTema.addEventListener('click', toggleTheme);
    }
    
    // --- LÓGICA DE GRÁFICOS (DEIXADA COMPLETA, MAS SEM REPETIÇÃO DE CÓDIGO) ---
    // Nota: O Chart.js precisa ser carregado para esta parte funcionar.
    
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
                    y: { beginAtZero: true }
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
                    y: { beginAtZero: true }
                }
            }
        });
    }
    
    // --- LÓGICA DE FRASES CHUCK NORRIS ---
    if (document.getElementById('frase')) {
        fetch("https://api.chucknorris.io/jokes/random")
            .then(response => response.json())
            .then(data => {
                fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(data.value)}&langpair=en|pt`)
                    .then(res => res.json())
                    .then(traduzido => {
                        document.getElementById("frase").textContent = traduzido.responseData.translatedText;
                    });
            });
    }
    
    // --- LÓGICA DE EXCLUSÃO DE CLIENTE SIMPLIFICADA E OTIMIZADA ---
    
    const popoverOptions = {
        html: true,
        sanitize: false, 
        content: function () {
            const clienteNome = this.getAttribute('data-cliente-nome');
            const clienteId = this.getAttribute('data-cliente-id');
            return `
                <p class="mb-2">Excluir <strong>${clienteNome}</strong>?</p>
                <button class="btn btn-danger btn-sm confirm-excluir me-2" data-id="${clienteId}">Sim</button>
                <button class="btn btn-secondary btn-sm btn-nao-excluir" data-id="${clienteId}">Não</button>
            `;
        }
    };
    // Inicializa todos os popovers
    document.querySelectorAll('.btn-excluir').forEach(popoverTriggerEl => {
        new bootstrap.Popover(popoverTriggerEl, popoverOptions);
    });
    
    // Unifica a lógica de clique para "Sim" e "Não"
    document.addEventListener('click', function (e) {
        if (e.target.classList.contains('confirm-excluir') || e.target.classList.contains('btn-nao-excluir')) {
            e.preventDefault();
            const clienteId = e.target.getAttribute('data-id');
            const btnExcluirOriginal = document.querySelector(`.btn-excluir[data-cliente-id="${clienteId}"]`);
            
            if (btnExcluirOriginal) {
                const popoverInstance = bootstrap.Popover.getInstance(btnExcluirOriginal);
                popoverInstance && popoverInstance.hide();
                
                // Se for o botão "Sim", remove a linha da tabela
                if (e.target.classList.contains('confirm-excluir')) {
                    const linhaCliente = btnExcluirOriginal.closest('tr');
                    linhaCliente && linhaCliente.remove();
                    console.log(`Cliente com ID ${clienteId} removido.`);
                }
            }
        }
    });
});