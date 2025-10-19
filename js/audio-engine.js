/**
 * Audio Engine - Web Audio API Drum Synthesizer
 * Sintetiza sonidos de batería usando osciladores, ruido y filtros
 */

class AudioEngine {
    constructor() {
        this.audioContext = null;
        this.masterGain = null;
        this.reverbNode = null;
        this.analyser = null;
        this.effectsProcessor = null;
        
        // Parámetros de cada instrumento
        this.instruments = {
            kick: {
                pitch: 60,
                decay: 0.5,
                tone: 0.5,
                character: 0.5  // 0=Soft, 0.5=Punchy, 1=Hard
            },
            snare: {
                pitch: 200,
                decay: 0.2,
                snap: 0.7,
                character: 0.5  // 0=Tight, 0.5=Crispy, 1=Snapy
            },
            hihat: {
                pitch: 6000,
                decay: 0.05,
                color: 0.5,
                character: 0.5  // 0=Closed, 0.5=Semi-Open, 1=Sizzle
            },
            clap: {
                pitch: 1000,
                decay: 0.15,
                density: 0.5,
                character: 0.5  // 0=Tight, 0.5=Natural, 1=Roomy
            },
            tom: {
                pitch: 150,
                decay: 0.4,
                tone: 0.5,
                character: 0.5  // 0=Dry, 0.5=Warm, 1=Boomy
            },
            cymbal: {
                pitch: 8000,
                decay: 1.5,
                metallic: 0.7,
                character: 0.5  // 0=Dark, 0.5=Bright, 1=Trashy
            }
        };
        
        this.init();
    }
    
    init() {
        // Inicializar AudioContext
        this.audioContext = new (window.AudioContext || window.webkitAudioContext)();
        
        // Crear procesador de efectos (V8)
        this.effectsProcessor = new EffectsProcessor(this.audioContext);
        
        // Crear nodo master gain
        this.masterGain = this.audioContext.createGain();
        this.masterGain.gain.value = 0.7;
        
        // Crear nodo de análisis para visualización
        this.analyser = this.audioContext.createAnalyser();
        this.analyser.fftSize = 2048;
        this.analyser.smoothingTimeConstant = 0.8;
        
        // Crear convolver para reverb simple (master reverb)
        this.reverbNode = this.audioContext.createGain();
        this.reverbNode.gain.value = 0.2;
        
        // Conectar cadenas de efectos por instrumento al master
        const instruments = ['kick', 'snare', 'hihat', 'clap', 'tom', 'cymbal'];
        instruments.forEach(instrument => {
            const chain = this.effectsProcessor.getChain(instrument);
            chain.output.connect(this.masterGain);
        });
        
        // Conectar cadena de audio master
        this.masterGain.connect(this.reverbNode);
        this.reverbNode.connect(this.analyser);
        this.analyser.connect(this.audioContext.destination);
    }
    
    /**
     * Sintetiza un sonido de kick drum
     * Character: 0=Soft (suave), 0.5=Punchy, 1=Hard (ataque agresivo)
     */
    playKick() {
        const params = this.instruments.kick;
        const now = this.audioContext.currentTime;
        
        // Oscilador para el cuerpo del kick
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.pitch, now);
        osc.frequency.exponentialRampToValueAtTime(params.pitch * 0.3, now + 0.05);
        
        oscGain.gain.setValueAtTime(1, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        // Character afecta el filtro y ataque
        const filter = this.audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 200 + (params.tone * 300);
        filter.Q.value = 1 + (params.character * 2);  // Más resonancia = más punchy
        
        // Agregar click de ataque basado en character
        if (params.character > 0.3) {
            const clickOsc = this.audioContext.createOscillator();
            const clickGain = this.audioContext.createGain();
            
            clickOsc.type = 'square';
            clickOsc.frequency.value = params.pitch * 4;
            
            const clickIntensity = (params.character - 0.3) * 1.5;
            clickGain.gain.setValueAtTime(clickIntensity * 0.5, now);
            clickGain.gain.exponentialRampToValueAtTime(0.01, now + 0.01);
            
            clickOsc.connect(clickGain);
            clickGain.connect(this.getInstrumentDestination('kick'));
            
            clickOsc.start(now);
            clickOsc.stop(now + 0.01);
        }
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(this.getInstrumentDestination('kick'));
        
        osc.start(now);
        osc.stop(now + params.decay);
        
        return params.decay;
    }
    
    /**
     * Sintetiza un sonido de snare drum
     * Character: 0=Tight (seco), 0.5=Crispy (crujiente), 1=Snapy (chasquido exagerado)
     */
    playSnare() {
        const params = this.instruments.snare;
        const now = this.audioContext.currentTime;
        
        // Oscilador tonal
        const osc1 = this.audioContext.createOscillator();
        const osc2 = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        
        osc1.type = 'triangle';
        osc1.frequency.value = params.pitch;
        osc2.type = 'triangle';
        osc2.frequency.value = params.pitch * 1.5;
        
        // Character afecta el balance tonal vs ruido
        const tonalLevel = 0.3 * (1 - params.character * 0.3);
        oscGain.gain.setValueAtTime(tonalLevel, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        osc1.connect(oscGain);
        osc2.connect(oscGain);
        
        // Generador de ruido para el snap
        const bufferSize = this.audioContext.sampleRate * params.decay;
        const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        noise.buffer = noiseBuffer;
        
        const noiseFilter = this.audioContext.createBiquadFilter();
        noiseFilter.type = 'highpass';
        // Character aumenta la frecuencia del filtro para más crunch
        noiseFilter.frequency.value = 1000 + (params.snap * 3000) + (params.character * 2000);
        noiseFilter.Q.value = 1 + (params.character * 3);  // Más Q = más crispy
        
        const noiseGain = this.audioContext.createGain();
        // Character aumenta el nivel de ruido
        const noiseLevel = params.snap * (1 + params.character * 0.5);
        noiseGain.gain.setValueAtTime(noiseLevel, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(this.getInstrumentDestination('snare'));
        oscGain.connect(this.getInstrumentDestination('snare'));
        
        osc1.start(now);
        osc1.stop(now + params.decay);
        osc2.start(now);
        osc2.stop(now + params.decay);
        noise.start(now);
        
        return params.decay;
    }
    
    /**
     * Sintetiza un sonido de hi-hat
     * Character: 0=Closed (cerrado), 0.5=Semi-Open, 1=Sizzle (chispeante)
     */
    playHiHat() {
        const params = this.instruments.hihat;
        const now = this.audioContext.currentTime;
        
        // Character afecta la duración del decay
        const actualDecay = params.decay * (1 + params.character * 3);
        
        // Generador de ruido filtrado
        const bufferSize = this.audioContext.sampleRate * actualDecay * 2;
        const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        noise.buffer = noiseBuffer;
        
        // Filtros para dar color al hi-hat
        const filter1 = this.audioContext.createBiquadFilter();
        filter1.type = 'highpass';
        filter1.frequency.value = params.pitch * (0.5 + params.color * 0.5);
        filter1.Q.value = 1;
        
        const filter2 = this.audioContext.createBiquadFilter();
        filter2.type = 'bandpass';
        filter2.frequency.value = params.pitch;
        // Character aumenta Q para más resonancia (sizzle)
        filter2.Q.value = 2 + (params.character * 4);
        
        const noiseGain = this.audioContext.createGain();
        noiseGain.gain.setValueAtTime(0.5, now);
        // Character afecta la curva de decay (más abierto = decay más largo)
        if (params.character < 0.3) {
            // Closed: decay rápido
            noiseGain.gain.exponentialRampToValueAtTime(0.01, now + actualDecay * 0.3);
        } else {
            // Semi-Open/Sizzle: decay gradual
            noiseGain.gain.exponentialRampToValueAtTime(0.01, now + actualDecay);
        }
        
        noise.connect(filter1);
        filter1.connect(filter2);
        filter2.connect(noiseGain);
        noiseGain.connect(this.getInstrumentDestination('hihat'));
        
        noise.start(now);
        
        return actualDecay;
    }
    
    /**
     * Sintetiza un sonido de clap
     * Character: 0=Tight (compacto), 0.5=Natural, 1=Roomy (espacioso, reverberante)
     */
    playClap() {
        const params = this.instruments.clap;
        const now = this.audioContext.currentTime;
        
        // Crear múltiples impulsos de ruido para simular clap
        const numClaps = 3 + Math.floor(params.density * 3);
        
        for (let i = 0; i < numClaps; i++) {
            // Character afecta el espaciado entre impulsos
            const baseDelay = i * 0.01 * (1 - params.density * 0.5);
            const characterSpacing = params.character * 0.015;  // Más espaciado = más roomy
            const delay = baseDelay + (i * characterSpacing);
            
            const bufferSize = this.audioContext.sampleRate * 0.05;
            const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
            const output = noiseBuffer.getChannelData(0);
            
            for (let j = 0; j < bufferSize; j++) {
                output[j] = Math.random() * 2 - 1;
            }
            
            const noise = this.audioContext.createBufferSource();
            noise.buffer = noiseBuffer;
            
            const filter = this.audioContext.createBiquadFilter();
            filter.type = 'bandpass';
            filter.frequency.value = params.pitch;
            // Character afecta el ancho de banda
            filter.Q.value = 2 * (1 - params.character * 0.4);  // Menos Q = más roomy
            
            const noiseGain = this.audioContext.createGain();
            const startTime = now + delay;
            // Character afecta el volumen de los impulsos posteriores (reverb tail)
            const gainLevel = 0.3 * (1 - i * 0.15 * (1 - params.character));
            noiseGain.gain.setValueAtTime(gainLevel, startTime);
            
            // Character aumenta el decay para efecto más espacioso
            const actualDecay = params.decay * (1 + params.character * 0.5);
            noiseGain.gain.exponentialRampToValueAtTime(0.01, startTime + actualDecay);
            
            noise.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(this.getInstrumentDestination('clap'));
            
            noise.start(startTime);
        }
        
        const totalTime = params.decay + (numClaps * 0.01) + (params.character * 0.05);
        return totalTime;
    }
    
    /**
     * Sintetiza un sonido de tom
     * Character: 0=Dry (seco), 0.5=Warm (cálido), 1=Boomy (resonante, con cuerpo)
     */
    playTom() {
        const params = this.instruments.tom;
        const now = this.audioContext.currentTime;
        
        const osc = this.audioContext.createOscillator();
        const oscGain = this.audioContext.createGain();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.pitch, now);
        // Character afecta el pitch sweep (más boomy = sweep más profundo)
        const sweepDepth = 0.5 - (params.character * 0.2);
        osc.frequency.exponentialRampToValueAtTime(params.pitch * sweepDepth, now + 0.1);
        
        oscGain.gain.setValueAtTime(1, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        const filter = this.audioContext.createBiquadFilter();
        filter.type = 'lowpass';
        filter.frequency.value = 500 + (params.tone * 1500);
        // Character aumenta resonancia para más boom
        filter.Q.value = 2 + (params.character * 3);
        
        // Agregar sub-oscilador para character > 0.5 (más boomy)
        if (params.character > 0.5) {
            const subOsc = this.audioContext.createOscillator();
            const subGain = this.audioContext.createGain();
            
            subOsc.type = 'sine';
            subOsc.frequency.value = params.pitch * 0.5;
            
            const subIntensity = (params.character - 0.5) * 2;
            subGain.gain.setValueAtTime(subIntensity * 0.4, now);
            subGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
            
            subOsc.connect(subGain);
            subGain.connect(this.getInstrumentDestination('tom'));
            
            subOsc.start(now);
            subOsc.stop(now + params.decay);
        }
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(this.getInstrumentDestination('tom'));
        
        osc.start(now);
        osc.stop(now + params.decay);
        
        return params.decay;
    }
    
    /**
     * Sintetiza un sonido de cymbal
     * Character: 0=Dark (oscuro), 0.5=Bright (brillante), 1=Trashy (sucio, metálico)
     */
    playCymbal() {
        const params = this.instruments.cymbal;
        const now = this.audioContext.currentTime;
        
        // Mezcla de osciladores para sonido metálico
        // Character afecta el número y ratio de armónicos
        const baseFreqs = [params.pitch, params.pitch * 1.3, params.pitch * 1.6, params.pitch * 2.1];
        const frequencies = params.character > 0.6 
            ? [...baseFreqs, params.pitch * 2.8, params.pitch * 3.5]  // Más armónicos = trashy
            : baseFreqs;
        
        frequencies.forEach((freq, i) => {
            const osc = this.audioContext.createOscillator();
            osc.type = 'square';
            osc.frequency.value = freq;
            
            // Character afecta el filtro de frecuencia
            const filter = this.audioContext.createBiquadFilter();
            if (params.character < 0.3) {
                // Dark: low-pass para atenuar agudos
                filter.type = 'lowpass';
                filter.frequency.value = params.pitch * 1.5;
            } else if (params.character > 0.7) {
                // Trashy: high-pass para enfatizar agudos
                filter.type = 'highpass';
                filter.frequency.value = params.pitch * 0.5;
            } else {
                // Bright: bandpass
                filter.type = 'bandpass';
                filter.frequency.value = params.pitch;
            }
            filter.Q.value = 0.5 + (params.character * 1.5);
            
            const oscGain = this.audioContext.createGain();
            oscGain.gain.setValueAtTime(0.1 * (1 - i * 0.15), now);
            oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
            
            osc.connect(filter);
            filter.connect(oscGain);
            oscGain.connect(this.getInstrumentDestination('cymbal'));
            
            osc.start(now);
            osc.stop(now + params.decay);
        });
        
        // Agregar ruido
        const bufferSize = this.audioContext.sampleRate * params.decay;
        const noiseBuffer = this.audioContext.createBuffer(1, bufferSize, this.audioContext.sampleRate);
        const output = noiseBuffer.getChannelData(0);
        
        for (let i = 0; i < bufferSize; i++) {
            output[i] = Math.random() * 2 - 1;
        }
        
        const noise = this.audioContext.createBufferSource();
        noise.buffer = noiseBuffer;
        
        const filter = this.audioContext.createBiquadFilter();
        filter.type = 'bandpass';
        // Character aumenta la frecuencia del filtro de ruido
        filter.frequency.value = params.pitch * (0.6 + params.character * 0.4);
        filter.Q.value = 0.5 + params.metallic + (params.character * 0.5);
        
        const noiseGain = this.audioContext.createGain();
        // Character aumenta el nivel de ruido (trashy)
        const noiseLevel = 0.3 * params.metallic * (1 + params.character * 0.5);
        noiseGain.gain.setValueAtTime(noiseLevel, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(this.getInstrumentDestination('cymbal'));
        
        noise.start(now);
        
        return params.decay;
    }
    
    /**
     * Reproduce un instrumento específico
     */
    play(instrument) {
        switch(instrument) {
            case 'kick':
                return this.playKick();
            case 'snare':
                return this.playSnare();
            case 'hihat':
                return this.playHiHat();
            case 'clap':
                return this.playClap();
            case 'tom':
                return this.playTom();
            case 'cymbal':
                return this.playCymbal();
            default:
                console.warn('Instrumento desconocido:', instrument);
                return 0;
        }
    }
    
    /**
     * Actualiza parámetros de un instrumento
     */
    updateParameter(instrument, param, value) {
        if (this.instruments[instrument] && this.instruments[instrument].hasOwnProperty(param)) {
            this.instruments[instrument][param] = parseFloat(value);
        }
    }
    
    /**
     * Establece el volumen master
     */
    setMasterVolume(value) {
        this.masterGain.gain.setValueAtTime(value, this.audioContext.currentTime);
    }
    
    /**
     * Establece el nivel de reverb
     */
    setReverb(value) {
        this.reverbNode.gain.setValueAtTime(value, this.audioContext.currentTime);
    }
    
    /**
     * Obtiene el analizador para visualización
     */
    getAnalyser() {
        return this.analyser;
    }
    
    /**
     * Obtiene el contexto de audio
     */
    getAudioContext() {
        return this.audioContext;
    }
    
    /**
     * Obtiene el destino (effects chain input) para un instrumento
     */
    getInstrumentDestination(instrument) {
        if (this.effectsProcessor) {
            const chain = this.effectsProcessor.getChain(instrument);
            return chain ? chain.input : this.masterGain;
        }
        return this.masterGain;
    }
    
    /**
     * Obtiene el procesador de efectos
     */
    getEffectsProcessor() {
        return this.effectsProcessor;
    }
}
