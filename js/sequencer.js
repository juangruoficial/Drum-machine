/**
 * Sequencer Module
 * Maneja el secuenciador de 16 pasos con control de tempo y patrones
 */

class Sequencer {
    constructor(audioEngine) {
        this.audioEngine = audioEngine;
        this.bpm = 120;
        this.currentStep = 0;
        this.isPlaying = false;
        this.intervalId = null;
        this.lookaheadTime = 25.0; // Lookahead en milisegundos
        this.scheduleAheadTime = 0.1; // Segundos para programar adelantado
        this.nextNoteTime = 0.0; // Tiempo del próximo beat
        this.instruments = ['kick', 'snare', 'hihat', 'clap', 'tom', 'cymbal'];
        this.stepPlayCallback = null; // Callback para MIDI output
        
        // Patrón: objeto con instrumentos como keys, cada uno con array de 16 pasos
        this.pattern = {
            kick: Array(16).fill(false),
            snare: Array(16).fill(false),
            hihat: Array(16).fill(false),
            clap: Array(16).fill(false),
            tom: Array(16).fill(false),
            cymbal: Array(16).fill(false)
        };
        
        // Almacenamiento de patrones guardados
        this.savedPatterns = this.loadPatternsFromStorage();
    }
    
    /**
     * Calcula el intervalo de tiempo entre pasos en segundos
     */
    getStepInterval() {
        // 16 pasos por compás, 4 beats por compás
        // Cada paso es 1/16 de nota
        return (60.0 / this.bpm) / 4; // Divide por 4 para obtener 16ths
    }
    
    /**
     * Inicia el secuenciador
     */
    play() {
        if (this.isPlaying) return;
        
        this.isPlaying = true;
        this.currentStep = 0;
        this.nextNoteTime = this.audioEngine.getAudioContext().currentTime;
        this.scheduler();
    }
    
    /**
     * Detiene el secuenciador
     */
    stop() {
        this.isPlaying = false;
        if (this.intervalId) {
            clearTimeout(this.intervalId);
            this.intervalId = null;
        }
        this.clearStepHighlight();
    }
    
    /**
     * Reinicia el secuenciador
     */
    reset() {
        this.stop();
        this.currentStep = 0;
        this.clearStepHighlight();
    }
    
    /**
     * Scheduler preciso usando Web Audio API timing
     */
    scheduler() {
        // Programar notas mientras estén dentro del lookahead
        while (this.nextNoteTime < this.audioEngine.getAudioContext().currentTime + this.scheduleAheadTime) {
            this.scheduleNote(this.currentStep, this.nextNoteTime);
            this.nextNote();
        }
        
        if (this.isPlaying) {
            this.intervalId = setTimeout(() => this.scheduler(), this.lookaheadTime);
        }
    }
    
    /**
     * Programa un paso específico para reproducirse
     */
    scheduleNote(step, time) {
        // Verificar qué instrumentos están activos en este paso
        this.instruments.forEach(instrument => {
            if (this.pattern[instrument][step]) {
                // Programar el sonido para el tiempo específico
                this.scheduledPlay(instrument, time);
                
                // Callback para MIDI output
                if (this.stepPlayCallback) {
                    const delay = (time - this.audioEngine.getAudioContext().currentTime) * 1000;
                    setTimeout(() => {
                        this.stepPlayCallback(instrument);
                    }, delay);
                }
            }
        });
        
        // Actualizar UI en el momento correcto
        const delay = (time - this.audioEngine.getAudioContext().currentTime) * 1000;
        setTimeout(() => {
            if (this.isPlaying) {
                this.highlightStep(step);
            }
        }, delay);
    }
    
    /**
     * Reproduce un instrumento en un tiempo programado
     */
    scheduledPlay(instrument, time) {
        const params = this.audioEngine.instruments[instrument];
        const ctx = this.audioEngine.getAudioContext();
        
        // Crear nodos de audio para el instrumento programado
        switch(instrument) {
            case 'kick':
                this.scheduleKick(ctx, params, time);
                break;
            case 'snare':
                this.scheduleSnare(ctx, params, time);
                break;
            case 'hihat':
                this.scheduleHiHat(ctx, params, time);
                break;
            case 'clap':
                this.scheduleClap(ctx, params, time);
                break;
            case 'tom':
                this.scheduleTom(ctx, params, time);
                break;
            case 'cymbal':
                this.scheduleCymbal(ctx, params, time);
                break;
        }
    }
    
    /**
     * Métodos de síntesis programados (similares a audio-engine pero con tiempo específico)
     */
    scheduleKick(ctx, params, time) {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.pitch, time);
        osc.frequency.exponentialRampToValueAtTime(params.pitch * 0.3, time + 0.05);
        
        oscGain.gain.setValueAtTime(1, time);
        oscGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
        
        filter.type = 'lowpass';
        filter.frequency.value = 200 + (params.tone * 300);
        filter.Q.value = 1;
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(this.audioEngine.getInstrumentDestination('kick'));
        
        osc.start(time);
        osc.stop(time + params.decay);
    }
    
    scheduleSnare(ctx, params, time) {
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const oscGain = ctx.createGain();
        
        osc1.type = 'triangle';
        osc1.frequency.value = params.pitch;
        osc2.type = 'triangle';
        osc2.frequency.value = params.pitch * 1.5;
        
        oscGain.gain.setValueAtTime(0.3, time);
        oscGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
        
        osc1.connect(oscGain);
        osc2.connect(oscGain);
        oscGain.connect(this.audioEngine.getInstrumentDestination('snare'));
        
        const bufferSize = ctx.sampleRate * params.decay;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        
        const noiseFilter = ctx.createBiquadFilter();
        noiseFilter.type = 'highpass';
        noiseFilter.frequency.value = 1000 + (params.snap * 3000);
        
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(params.snap, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
        
        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.audioEngine.getInstrumentDestination('snare'));
        
        osc1.start(time);
        osc1.stop(time + params.decay);
        osc2.start(time);
        osc2.stop(time + params.decay);
        noise.start(time);
    }
    
    scheduleHiHat(ctx, params, time) {
        const bufferSize = ctx.sampleRate * params.decay * 2;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        
        const filter1 = ctx.createBiquadFilter();
        filter1.type = 'highpass';
        filter1.frequency.value = params.pitch * (0.5 + params.color * 0.5);
        
        const filter2 = ctx.createBiquadFilter();
        filter2.type = 'bandpass';
        filter2.frequency.value = params.pitch;
        filter2.Q.value = 2;
        
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.5, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
        
        noise.connect(filter1);
        filter1.connect(filter2);
        filter2.connect(noiseGain);
        noiseGain.connect(this.audioEngine.getInstrumentDestination('hihat'));
        
        noise.start(time);
    }
    
    scheduleClap(ctx, params, time) {
        const numClaps = 3 + Math.floor(params.density * 3);
        
        for (let i = 0; i < numClaps; i++) {
            const delay = i * 0.01 * (1 - params.density * 0.5);
            
            const bufferSize = ctx.sampleRate * 0.05;
            const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
            const output = noiseBuffer.getChannelData(0);
            
            for (let j = 0; j < bufferSize; j++) {
                output[j] = Math.random() * 2 - 1;
            }
            
            const noise = ctx.createBufferSource();
            noise.buffer = noiseBuffer;
            
            const filter = ctx.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = params.pitch;
            filter.Q.value = 2;
            
            const noiseGain = ctx.createGain();
            const startTime = time + delay;
            noiseGain.gain.setValueAtTime(0.3, startTime);
            noiseGain.gain.exponentialRampToValueAtTime(0.01, startTime + params.decay);
            
            noise.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(this.audioEngine.getInstrumentDestination('clap'));
            
            noise.start(startTime);
        }
    }
    
    scheduleTom(ctx, params, time) {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.pitch, time);
        osc.frequency.exponentialRampToValueAtTime(params.pitch * 0.5, time + 0.1);
        
        oscGain.gain.setValueAtTime(1, time);
        oscGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
        
        filter.type = 'lowpass';
        filter.frequency.value = 500 + (params.tone * 1500);
        filter.Q.value = 2;
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(this.audioEngine.getInstrumentDestination('tom'));
        
        osc.start(time);
        osc.stop(time + params.decay);
    }
    
    scheduleCymbal(ctx, params, time) {
        const frequencies = [params.pitch, params.pitch * 1.3, params.pitch * 1.6, params.pitch * 2.1];
        
        frequencies.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            osc.type = 'square';
            osc.frequency.value = freq;
            
            const oscGain = ctx.createGain();
            oscGain.gain.setValueAtTime(0.1 * (1 - i * 0.15), time);
            oscGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
            
            osc.connect(oscGain);
            oscGain.connect(this.audioEngine.getInstrumentDestination('cymbal'));
            
            osc.start(time);
            osc.stop(time + params.decay);
        });
        
        const bufferSize = ctx.sampleRate * params.decay;
        const noiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = ctx.createBufferSource();
        noise.buffer = noiseBuffer;
        
        const filter = ctx.createBiquadFilter();
        filter.type = 'bandpass';
        filter.frequency.value = params.pitch * 0.8;
        filter.Q.value = 0.5 + params.metallic;
        
        const noiseGain = ctx.createGain();
        noiseGain.gain.setValueAtTime(0.3 * params.metallic, time);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, time + params.decay);
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.audioEngine.getInstrumentDestination('cymbal'));
        
        noise.start(time);
    }
    
    /**
     * Avanza al siguiente paso
     */
    nextNote() {
        const secondsPerStep = this.getStepInterval();
        this.nextNoteTime += secondsPerStep;
        this.currentStep = (this.currentStep + 1) % 16;
    }
    
    /**
     * Resalta el paso actual en la UI
     */
    highlightStep(step) {
        // Limpiar resaltado previo
        this.clearStepHighlight();
        
        // Resaltar paso actual
        const stepButtons = document.querySelectorAll(`.step[data-step="${step}"]`);
        stepButtons.forEach(btn => btn.classList.add('current'));
    }
    
    /**
     * Limpia el resaltado de pasos
     */
    clearStepHighlight() {
        const currentSteps = document.querySelectorAll('.step.current');
        currentSteps.forEach(step => step.classList.remove('current'));
    }
    
    /**
     * Alterna un paso en el patrón
     */
    toggleStep(instrument, step) {
        this.pattern[instrument][step] = !this.pattern[instrument][step];
    }
    
    /**
     * Obtiene el estado de un paso
     */
    getStepState(instrument, step) {
        return this.pattern[instrument][step];
    }
    
    /**
     * Establece el BPM
     */
    setBPM(bpm) {
        this.bpm = Math.max(60, Math.min(200, bpm));
    }
    
    /**
     * Limpia todo el patrón
     */
    clearPattern() {
        this.instruments.forEach(instrument => {
            this.pattern[instrument] = Array(16).fill(false);
        });
    }
    
    /**
     * Guarda un patrón
     */
    savePattern(name) {
        if (!name || name.trim() === '') {
            return { success: false, message: 'Por favor ingresa un nombre para el patrón' };
        }
        
        const patternCopy = JSON.parse(JSON.stringify(this.pattern));
        this.savedPatterns[name] = {
            pattern: patternCopy,
            bpm: this.bpm,
            timestamp: Date.now()
        };
        
        this.savePatternsToStorage();
        return { success: true, message: `Patrón "${name}" guardado` };
    }
    
    /**
     * Carga un patrón
     */
    loadPattern(name) {
        if (!this.savedPatterns[name]) {
            return { success: false, message: 'Patrón no encontrado' };
        }
        
        const saved = this.savedPatterns[name];
        this.pattern = JSON.parse(JSON.stringify(saved.pattern));
        this.bpm = saved.bpm;
        
        return { success: true, message: `Patrón "${name}" cargado`, bpm: saved.bpm };
    }
    
    /**
     * Elimina un patrón guardado
     */
    deletePattern(name) {
        if (!this.savedPatterns[name]) {
            return { success: false, message: 'Patrón no encontrado' };
        }
        
        delete this.savedPatterns[name];
        this.savePatternsToStorage();
        return { success: true, message: `Patrón "${name}" eliminado` };
    }
    
    /**
     * Obtiene la lista de patrones guardados
     */
    getSavedPatternNames() {
        return Object.keys(this.savedPatterns);
    }
    
    /**
     * Guarda patrones en localStorage
     */
    savePatternsToStorage() {
        try {
            localStorage.setItem('tr08_patterns', JSON.stringify(this.savedPatterns));
        } catch (e) {
            console.error('Error al guardar patrones:', e);
        }
    }
    
    /**
     * Carga patrones desde localStorage
     */
    loadPatternsFromStorage() {
        try {
            const stored = localStorage.getItem('tr08_patterns');
            return stored ? JSON.parse(stored) : {};
        } catch (e) {
            console.error('Error al cargar patrones:', e);
            return {};
        }
    }
    
    /**
     * Registra un callback para cuando se toca un paso
     * Útil para MIDI output
     */
    onStepPlay(callback) {
        this.stepPlayCallback = callback;
    }
}
