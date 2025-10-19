/**
 * Waveform Visualizer
 * Visualiza la forma de onda del audio en tiempo real usando Canvas
 */

class WaveformVisualizer {
    constructor(canvasId, analyser) {
        this.canvas = document.getElementById(canvasId);
        this.ctx = this.canvas.getContext('2d');
        this.analyser = analyser;
        this.dataArray = null;
        this.bufferLength = 0;
        this.animationId = null;
        this.isRunning = false;
        
        // Colores para el estilo TR-08
        this.backgroundColor = '#1a1a1a';
        this.waveformColor = '#00ff41';
        this.gridColor = '#333333';
        
        this.init();
    }
    
    init() {
        // Configurar el tamaño del canvas
        this.resizeCanvas();
        
        // Configurar el analizador
        this.bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(this.bufferLength);
        
        // Iniciar la animación
        this.start();
        
        // Redimensionar canvas si cambia el tamaño de ventana
        window.addEventListener('resize', () => this.resizeCanvas());
    }
    
    resizeCanvas() {
        const rect = this.canvas.getBoundingClientRect();
        this.canvas.width = rect.width;
        this.canvas.height = rect.height;
    }
    
    drawGrid() {
        this.ctx.strokeStyle = this.gridColor;
        this.ctx.lineWidth = 1;
        
        // Líneas horizontales
        const horizontalLines = 5;
        for (let i = 0; i <= horizontalLines; i++) {
            const y = (this.canvas.height / horizontalLines) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(0, y);
            this.ctx.lineTo(this.canvas.width, y);
            this.ctx.stroke();
        }
        
        // Líneas verticales
        const verticalLines = 10;
        for (let i = 0; i <= verticalLines; i++) {
            const x = (this.canvas.width / verticalLines) * i;
            this.ctx.beginPath();
            this.ctx.moveTo(x, 0);
            this.ctx.lineTo(x, this.canvas.height);
            this.ctx.stroke();
        }
    }
    
    draw() {
        if (!this.isRunning) return;
        
        this.animationId = requestAnimationFrame(() => this.draw());
        
        // Obtener datos del analizador
        this.analyser.getByteTimeDomainData(this.dataArray);
        
        // Limpiar canvas
        this.ctx.fillStyle = this.backgroundColor;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        // Dibujar grid
        this.drawGrid();
        
        // Dibujar forma de onda
        this.ctx.lineWidth = 2;
        this.ctx.strokeStyle = this.waveformColor;
        this.ctx.beginPath();
        
        const sliceWidth = this.canvas.width / this.bufferLength;
        let x = 0;
        
        for (let i = 0; i < this.bufferLength; i++) {
            const v = this.dataArray[i] / 128.0;
            const y = v * (this.canvas.height / 2);
            
            if (i === 0) {
                this.ctx.moveTo(x, y);
            } else {
                this.ctx.lineTo(x, y);
            }
            
            x += sliceWidth;
        }
        
        this.ctx.lineTo(this.canvas.width, this.canvas.height / 2);
        this.ctx.stroke();
        
        // Dibujar línea central
        this.ctx.strokeStyle = '#555555';
        this.ctx.lineWidth = 1;
        this.ctx.beginPath();
        this.ctx.moveTo(0, this.canvas.height / 2);
        this.ctx.lineTo(this.canvas.width, this.canvas.height / 2);
        this.ctx.stroke();
        
        // Dibujar indicador de nivel
        this.drawLevelIndicator();
    }
    
    drawLevelIndicator() {
        // Calcular nivel RMS
        let sum = 0;
        for (let i = 0; i < this.bufferLength; i++) {
            const normalized = (this.dataArray[i] - 128) / 128;
            sum += normalized * normalized;
        }
        const rms = Math.sqrt(sum / this.bufferLength);
        const db = 20 * Math.log10(rms + 0.0001);
        const normalizedLevel = Math.max(0, Math.min(1, (db + 60) / 60));
        
        // Dibujar barra de nivel
        const barWidth = 20;
        const barHeight = this.canvas.height - 20;
        const barX = this.canvas.width - barWidth - 10;
        const barY = 10;
        
        // Fondo de la barra
        this.ctx.fillStyle = '#222222';
        this.ctx.fillRect(barX, barY, barWidth, barHeight);
        
        // Nivel actual
        const levelHeight = barHeight * normalizedLevel;
        const gradient = this.ctx.createLinearGradient(barX, barY + barHeight, barX, barY);
        gradient.addColorStop(0, '#00ff00');
        gradient.addColorStop(0.6, '#ffff00');
        gradient.addColorStop(1, '#ff0000');
        
        this.ctx.fillStyle = gradient;
        this.ctx.fillRect(barX, barY + barHeight - levelHeight, barWidth, levelHeight);
        
        // Borde
        this.ctx.strokeStyle = '#666666';
        this.ctx.lineWidth = 1;
        this.ctx.strokeRect(barX, barY, barWidth, barHeight);
    }
    
    start() {
        if (!this.isRunning) {
            this.isRunning = true;
            this.draw();
        }
    }
    
    stop() {
        this.isRunning = false;
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
            this.animationId = null;
        }
    }
    
    setAnalyser(analyser) {
        this.analyser = analyser;
        this.bufferLength = this.analyser.frequencyBinCount;
        this.dataArray = new Uint8Array(this.bufferLength);
    }
}
