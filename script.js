let sequencia = [];
let sequenciaJogador = [];
let jogando = false;

function iniciarJogo() {
    document.getElementById('inicio').style.display = 'none';
    document.getElementById('jogo').style.display = 'flex';
    sequencia = [];
    sequenciaJogador = [];
    jogando = true;
    proximaRodada();
}

function proximaRodada() {
    sequenciaJogador = [];
    sequencia.push(getCoreAleatoria());
    document.getElementById('status').textContent = `Nível ${sequencia.length}`;
    mostrarSequencia();
}

function getCoreAleatoria() {
    const cores = ['red', 'green', 'blue', 'yellow'];
    return cores[Math.floor(Math.random() * cores.length)];
}

function mostrarSequencia() {
    jogando = false;
    let i = 0;
    document.getElementById('status').textContent = `Nível ${sequencia.length}`;
    
    // Desativa todas as cores antes de começar
    desativarTodasCores();
    
    const interval = setInterval(() => {
        // Primeiro desativa a cor anterior (se houver)
        if (i > 0) {
            desativarCor(sequencia[i-1]);
        }
        
        if (i < sequencia.length) {
            ativarCor(sequencia[i]);
            i++;
        } else {
            clearInterval(interval);
            setTimeout(() => {
                desativarTodasCores(); // Garante que todas as cores estejam desativadas no final
                jogando = true;
            }, 500);
        }
    }, 1000);
}

function ativarCor(cor) {
    const elemento = document.getElementById(cor);
    elemento.classList.remove('active'); // Remove primeiro
    void elemento.offsetWidth; // Força um reflow
    elemento.classList.add('active');
    
    // Toca o som correspondente
    const sound = document.getElementById(cor + 'Sound');
    sound.currentTime = 0;
    sound.play();
}

function desativarTodasCores() {
    ['red', 'green', 'blue', 'yellow'].forEach(cor => {
        const elemento = document.getElementById(cor);
        elemento.classList.remove('active');
    });
}

function clicarCor(cor) {
    if (!jogando) return;
    
    ativarCor(cor);
    setTimeout(() => desativarCor(cor), 300);
    
    sequenciaJogador.push(cor);
    verificarSequencia();
}

function desativarCor(cor) {
    const elemento = document.getElementById(cor);
    elemento.classList.remove('active');
}

function verificarSequencia() {
    const index = sequenciaJogador.length - 1;
    if (sequenciaJogador[index] !== sequencia[index]) {
        gameOver();
        return;
    }
    
    if (sequenciaJogador.length === sequencia.length) {
        jogando = false;
        setTimeout(proximaRodada, 1000);
    }
}

function gameOver() {
    jogando = false;
    document.getElementById('status').textContent = `Game Over! Pontuação: ${sequencia.length - 1}`;
    document.getElementById('voltar').style.display = 'block';
}

function voltarInicio() {
    document.getElementById('jogo').style.display = 'none';
    document.getElementById('inicio').style.display = 'block';
    document.getElementById('voltar').style.display = 'none';
}