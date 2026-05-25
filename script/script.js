// Base de dados mockada (Simula o banco de dados dentro da página estática)
const dadosClimaticos = [
    { cidade: "Curitiba", temp: "18°C", umidade: "82%", status: "Estável", alerta: "normal" },
    { cidade: "Pato Branco", temp: "24°C", umidade: "55%", status: "Atenção: Baixa Umidade", alerta: "atencao" },
    { cidade: "Rio de Janeiro", temp: "34°C", umidade: "40%", status: "Alerta: Calor Extremo", alerta: "perigo" },
    { cidade: "São Paulo", temp: "21°C", umidade: "70%", status: "Estável", alerta: "normal" },
    { cidade: "Salvador", temp: "29°C", umidade: "78%", status: "Estável", alerta: "normal" },
    { cidade: "Manaus", temp: "31°C", umidade: "90%", status: "Alerta: Temporal iminente", alerta: "perigo" },
    { cidade: "Serra Leoa", temp: "34°C", umidade: "10%", status: "Alerta: Tudo fudido", alerta: "perigo" }
];


const gridClima = document.getElementById('grid-clima');
const searchBar = document.getElementById('search-bar');
const themeToggle = document.getElementById('theme-toggle');

// Função para renderizar os cards na tela
function renderizarCards(listaCidades) {
    gridClima.innerHTML = ""; // Limpa a tela antes de renderizar
    
    if(listaCidades.length === 0) {
        gridClima.innerHTML = `<p style="grid-column: 1/-1; text-align: center;">Nenhuma cidade encontrada.</p>`;
        return;
    }

    listaCidades.forEach(info => {
        const cardHTML = `
            <div class="card">
                <h3>📍 ${info.cidade}</h3>
                <p><strong>Temperatura:</strong> ${info.temp}</p>
                <p><strong>Umidade:</strong> ${info.umidade}</p>
                <span class="status-alerta ${info.alerta}">${info.status}</span>
            </div>
        `;
        gridClima.innerHTML += cardHTML;
    });
}

// Evento de Busca em tempo real (Filtro Dinâmico)
searchBar.addEventListener('input', (e) => {
    const termoBusca = e.target.value.toLowerCase();
    const cidadesFiltradas = dadosClimaticos.filter(item => 
        item.cidade.toLowerCase().includes(termoBusca)
    );
    renderizarCards(cidadesFiltradas);
});

// Evento para Mudar o Tema (Light/Dark Mode) via JavaScript
themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    if (currentTheme === 'dark') {
        document.documentElement.setAttribute('data-theme', 'light');
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
    }
});

// Inicialização: Renderiza todos os cards ao abrir a página
renderizarCards(dadosClimaticos);