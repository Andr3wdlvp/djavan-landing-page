// ==========================================
// 1. Efeito de Notas Musicais Flutuantes com Canvas
// ==========================================
const canvas = document.getElementById('canvas-musica');
if (canvas) {
    const ctx = canvas.getContext('2d');

    // Ajusta o tamanho do canvas para cobrir o header
    function resizeCanvas() {
        canvas.width = canvas.offsetWidth;
        canvas.height = canvas.offsetHeight;
    }
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // Lista de símbolos musicais
    const simbolos = ['♪', '♫', '♬', '♩'];
    const particulas = [];
    const numParticulas = 25;

    class Particula {
        constructor() {
            this.reset();
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = canvas.height + Math.random() * 50;
            this.size = Math.random() * 16 + 10;
            this.speedY = Math.random() * 1 + 0.5;
            this.speedX = (Math.random() - 0.5) * 0.8;
            this.simbolo = simbolos[Math.floor(Math.random() * simbolos.length)];
            this.opacity = Math.random() * 0.5 + 0.2;
            
            // Tons de azul e ciano para o contraste
            const coresAzuis = ['#1e90ff', '#00bfff', '#7b68ee', '#4169e1'];
            this.color = coresAzuis[Math.floor(Math.random() * coresAzuis.length)];
        }

        update() {
            this.y -= this.speedY;
            this.x += this.speedX;
            if (this.y < -20) {
                this.reset();
            }
        }

        draw() {
            ctx.font = `${this.size}px sans-serif`;
            ctx.fillStyle = this.color;
            ctx.globalAlpha = this.opacity;
            ctx.fillText(this.simbolo, this.x, this.y);
            ctx.globalAlpha = 1.0; // Reseta a opacidade
        }
    }

    // Inicializa as partículas
    for (let i = 0; i < numParticulas; i++) {
        particulas.push(new Particula());
    }

    // Loop de animação
    function animar() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        
        particulas.forEach(p => {
            p.update();
            p.draw();
        });

        requestAnimationFrame(animar);
    }

    animar();
}

// ==========================================
// 2. Efeito de Máquina de Escrever no Título
// ==========================================
const elementoTitulo = document.getElementById('titulo-principal');
if (elementoTitulo) {
    const textoOriginal = elementoTitulo.textContent;
    elementoTitulo.textContent = '';
    let i = 0;

    function digitar() {
        if (i < textoOriginal.length) {
            elementoTitulo.textContent += textoOriginal.charAt(i);
            i++;
            setTimeout(digitar, 80); // Velocidade da digitação (em milissegundos)
        }
    }
    
    // Inicia o efeito após um pequeno delay
    setTimeout(digitar, 500);
}