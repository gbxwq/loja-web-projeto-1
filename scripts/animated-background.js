(function() {
    const canvas = document.getElementById('animated-background');
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    
    let width = canvas.width = window.innerWidth;
    let height = canvas.height = window.innerHeight;
    
    // Configurações para replicar exatamente o efeito original (mas em azul)
    const numParticles = 100; // Quantidade de partículas
    const maxConnectionDistance = 120; // Distância máxima para conectar linhas
    const particleRadius = 1.5; // Raio das partículas
    const baseSpeed = 0.3; // Velocidade base de movimento
    
    const particles = [];
    
    // Classe para representar uma partícula
    class Particle {
        constructor() {
            this.x = Math.random() * width;
            this.y = Math.random() * height;
            this.vx = (Math.random() - 0.5) * baseSpeed;
            this.vy = (Math.random() - 0.5) * baseSpeed;
            this.radius = particleRadius;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.05;
            // Centro de rotação (para movimento circular)
            this.centerX = this.x;
            this.centerY = this.y;
            this.orbitRadius = 15 + Math.random() * 30;
            this.orbitSpeed = (Math.random() - 0.5) * 0.015;
            this.orbitAngle = Math.random() * Math.PI * 2;
        }
        
        update() {
            // Movimento orbital (rotação)
            this.orbitAngle += this.orbitSpeed;
            this.centerX += this.vx;
            this.centerY += this.vy;
            
            // Posição com rotação orbital
            this.x = this.centerX + Math.cos(this.orbitAngle) * this.orbitRadius;
            this.y = this.centerY + Math.sin(this.orbitAngle) * this.orbitRadius;
            
            // Rotaciona a partícula
            this.rotation += this.rotationSpeed;
            
            // Rebate nas bordas da tela
            if (this.centerX < 0 || this.centerX > width) {
                this.vx *= -1;
                this.centerX = Math.max(0, Math.min(width, this.centerX));
            }
            if (this.centerY < 0 || this.centerY > height) {
                this.vy *= -1;
                this.centerY = Math.max(0, Math.min(height, this.centerY));
            }
            
            // Mantém dentro dos limites
            this.x = Math.max(0, Math.min(width, this.x));
            this.y = Math.max(0, Math.min(height, this.y));
        }
        
        draw() {
            // Desenha a partícula como um pequeno ponto
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.beginPath();
            ctx.arc(0, 0, this.radius, 0, Math.PI * 2, false);
            ctx.fillStyle = 'rgba(59, 130, 246, 0.8)'; // Azul
            ctx.fill();
            ctx.restore();
        }
    }
    
    // Função para conectar partículas próximas
    function connectParticles() {
        for (let i = 0; i < particles.length; i++) {
            for (let j = i + 1; j < particles.length; j++) {
                const p1 = particles[i];
                const p2 = particles[j];
                
                // Calcula a distância entre as partículas
                const dx = p1.x - p2.x;
                const dy = p1.y - p2.y;
                const distance = Math.sqrt(dx * dx + dy * dy);
                
                // Se estão próximas o suficiente, conecta com uma linha
                if (distance < maxConnectionDistance) {
                    // Opacidade baseada na distância (mais próximo = mais opaco)
                    const opacity = (1 - distance / maxConnectionDistance) * 0.5;
                    
                    ctx.beginPath();
                    ctx.moveTo(p1.x, p1.y);
                    ctx.lineTo(p2.x, p2.y);
                    ctx.strokeStyle = `rgba(59, 130, 246, ${opacity})`; // Azul
                    ctx.lineWidth = 1.2;
                    ctx.lineCap = 'round';
                    ctx.stroke();
                }
            }
        }
    }
    
    // Inicializa as partículas
    function init() {
        for (let i = 0; i < numParticles; i++) {
            particles.push(new Particle());
        }
    }
    
    // Loop de animação
    function animate() {
        ctx.clearRect(0, 0, width, height);
        
        // Atualiza e desenha todas as partículas
        particles.forEach(particle => {
            particle.update();
            particle.draw();
        });
        
        // Conecta partículas próximas
        connectParticles();
        
        requestAnimationFrame(animate);
    }
    
    // Ajusta o tamanho quando a janela é redimensionada
    function handleResize() {
        width = canvas.width = window.innerWidth;
        height = canvas.height = window.innerHeight;
        
        // Reposiciona partículas que saíram da tela
        particles.forEach(particle => {
            if (particle.x > width) particle.x = width;
            if (particle.y > height) particle.y = height;
        });
    }
    
    window.addEventListener('resize', handleResize);
    
    // Aguarda o carregamento completo antes de iniciar
    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', () => {
            init();
            animate();
        });
    } else {
        init();
        animate();
    }
})();
