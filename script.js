// Gestion des accordéons
document.querySelectorAll('.accordion-header').forEach(header => {
    header.addEventListener('click', () => {
        const item = header.parentElement;
        const isActive = item.classList.contains('active');
        
        // Fermer les autres sections
        document.querySelectorAll('.accordion-item').forEach(i => i.classList.remove('active'));
        
        if (!isActive) {
            item.classList.add('active');
        }
    });
});

// Animation de l'arrière-plan : Graphique en chandeliers japonais lents
const canvas = document.getElementById('candlestickCanvas');
const ctx = canvas.getContext('2d');

function resizeCanvas() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
window.addEventListener('resize', resizeCanvas);
resizeCanvas();

let candles = [];
const candleWidth = 14;
const candleSpacing = 22;
let currentX = 0;
let lastClose = canvas.height / 2;

function initCandles() {
    candles = [];
    currentX = 20;
    let numCandles = Math.floor(canvas.width / candleSpacing) + 5;
    
    for (let i = 0; i < numCandles; i++) {
        let open = lastClose;
        let change = (Math.random() - 0.48) * 35;
        let close = open + change;
        let high = Math.max(open, close) + Math.random() * 15;
        let low = Math.min(open, close) - Math.random() * 15;
        
        candles.push({ x: currentX, open, close, high, low });
        lastClose = close;
        currentX += candleSpacing;
    }
}
initCandles();

let frameCounter = 0;

function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    frameCounter++;
    // Ralentir le défilement (ajuster le nombre de frames)
    if (frameCounter > 3) {
        frameCounter = 0;
        candles.forEach(c => c.x -= 0.5);
        
        // Recycler les bougies hors champ à gauche pour en recréer à droite
        if (candles[0].x < -50) {
            candles.shift();
            let last = candles[candles.length - 1];
            let open = last.close;
            let change = (Math.random() - 0.48) * 35;
            let close = open + change;
            let high = Math.max(open, close) + Math.random() * 15;
            let low = Math.min(open, close) - Math.random() * 15;
            
            candles.push({
                x: last.x + candleSpacing,
                open, close, high, low
            });
        }
    }

    // Dessiner chaque bougie (vert = hausse, rouge = baisse)
    candles.forEach(c => {
        const isGreen = c.close >= c.open;
        const color = isGreen ? '#238636' : '#da3633';
        
        // Mèche
        ctx.strokeStyle = color;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(c.x + candleWidth / 2, c.low);
        ctx.lineTo(c.x + candleWidth / 2, c.high);
        ctx.stroke();

        // Corps
        ctx.fillStyle = color;
        const topY = Math.min(c.open, c.close);
        const height = Math.max(Math.abs(c.close - c.open), 2);
        ctx.fillRect(c.x, topY, candleWidth, height);
    });

    requestAnimationFrame(animate);
}

animate();