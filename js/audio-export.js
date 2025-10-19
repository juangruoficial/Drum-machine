/**
 * Audio Export Module
 * Exporta audio renderizado a diferentes calidades (sample rate y bit depth)
 */

class AudioExporter {
    constructor(audioEngine) {
        this.audioEngine = audioEngine;
    }
    
    /**
     * Renderiza y exporta el audio actual del instrumento
     */
    async exportAudio(instrument, sampleRate, bitDepth, duration) {
        try {
            // Crear un contexto offline para renderizar
            const offlineContext = new OfflineAudioContext(
                2, // stereo
                sampleRate * duration,
                sampleRate
            );
            
            // Recrear la cadena de audio en el contexto offline
            const masterGain = offlineContext.createGain();
            masterGain.gain.value = this.audioEngine.masterGain.gain.value;
            masterGain.connect(offlineContext.destination);
            
            // Renderizar el sonido del instrumento en el contexto offline
            await this.renderInstrument(instrument, offlineContext, masterGain);
            
            // Renderizar el audio
            const renderedBuffer = await offlineContext.startRendering();
            
            // Convertir a WAV
            const wavBlob = this.bufferToWave(renderedBuffer, bitDepth);
            
            return wavBlob;
            
        } catch (error) {
            console.error('Error al exportar audio:', error);
            throw error;
        }
    }
    
    /**
     * Renderiza un instrumento específico en un contexto offline
     */
    async renderInstrument(instrument, offlineContext, destination) {
        const params = this.audioEngine.instruments[instrument];
        const now = 0;
        
        switch(instrument) {
            case 'kick':
                this.renderKick(offlineContext, destination, params, now);
                break;
            case 'snare':
                this.renderSnare(offlineContext, destination, params, now);
                break;
            case 'hihat':
                this.renderHiHat(offlineContext, destination, params, now);
                break;
            case 'clap':
                this.renderClap(offlineContext, destination, params, now);
                break;
            case 'tom':
                this.renderTom(offlineContext, destination, params, now);
                break;
            case 'cymbal':
                this.renderCymbal(offlineContext, destination, params, now);
                break;
        }
    }
    
    renderKick(ctx, dest, params, now) {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.pitch, now);
        osc.frequency.exponentialRampToValueAtTime(params.pitch * 0.3, now + 0.05);
        
        oscGain.gain.setValueAtTime(1, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        filter.type = 'lowpass';
        filter.frequency.value = 200 + (params.tone * 300);
        filter.Q.value = 1;
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(dest);
        
        osc.start(now);
        osc.stop(now + params.decay);
    }
    
    renderSnare(ctx, dest, params, now) {
        // Osciladores tonales
        const osc1 = ctx.createOscillator();
        const osc2 = ctx.createOscillator();
        const oscGain = ctx.createGain();
        
        osc1.type = 'triangle';
        osc1.frequency.value = params.pitch;
        osc2.type = 'triangle';
        osc2.frequency.value = params.pitch * 1.5;
        
        oscGain.gain.setValueAtTime(0.3, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        osc1.connect(oscGain);
        osc2.connect(oscGain);
        oscGain.connect(dest);
        
        // Ruido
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
        noiseGain.gain.setValueAtTime(params.snap, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        noise.connect(noiseFilter);
        noiseFilter.connect(noiseGain);
        noiseGain.connect(dest);
        
        osc1.start(now);
        osc1.stop(now + params.decay);
        osc2.start(now);
        osc2.stop(now + params.decay);
        noise.start(now);
    }
    
    renderHiHat(ctx, dest, params, now) {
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
        noiseGain.gain.setValueAtTime(0.5, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        noise.connect(filter1);
        filter1.connect(filter2);
        filter2.connect(noiseGain);
        noiseGain.connect(dest);
        
        noise.start(now);
    }
    
    renderClap(ctx, dest, params, now) {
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
            const startTime = now + delay;
            noiseGain.gain.setValueAtTime(0.3, startTime);
            noiseGain.gain.exponentialRampToValueAtTime(0.01, startTime + params.decay);
            
            noise.connect(filter);
            filter.connect(noiseGain);
            noiseGain.connect(dest);
            
            noise.start(startTime);
        }
    }
    
    renderTom(ctx, dest, params, now) {
        const osc = ctx.createOscillator();
        const oscGain = ctx.createGain();
        const filter = ctx.createBiquadFilter();
        
        osc.type = 'sine';
        osc.frequency.setValueAtTime(params.pitch, now);
        osc.frequency.exponentialRampToValueAtTime(params.pitch * 0.5, now + 0.1);
        
        oscGain.gain.setValueAtTime(1, now);
        oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        filter.type = 'lowpass';
        filter.frequency.value = 500 + (params.tone * 1500);
        filter.Q.value = 2;
        
        osc.connect(filter);
        filter.connect(oscGain);
        oscGain.connect(dest);
        
        osc.start(now);
        osc.stop(now + params.decay);
    }
    
    renderCymbal(ctx, dest, params, now) {
        const frequencies = [params.pitch, params.pitch * 1.3, params.pitch * 1.6, params.pitch * 2.1];
        
        frequencies.forEach((freq, i) => {
            const osc = ctx.createOscillator();
            osc.type = 'square';
            osc.frequency.value = freq;
            
            const oscGain = ctx.createGain();
            oscGain.gain.setValueAtTime(0.1 * (1 - i * 0.15), now);
            oscGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
            
            osc.connect(oscGain);
            oscGain.connect(dest);
            
            osc.start(now);
            osc.stop(now + params.decay);
        });
        
        // Ruido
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
        noiseGain.gain.setValueAtTime(0.3 * params.metallic, now);
        noiseGain.gain.exponentialRampToValueAtTime(0.01, now + params.decay);
        
        noise.connect(filter);
        filter.connect(noiseGain);
        noiseGain.connect(dest);
        
        noise.start(now);
    }
    
    /**
     * Convierte un AudioBuffer a formato WAV
     */
    bufferToWave(audioBuffer, bitDepth) {
        const numChannels = audioBuffer.numberOfChannels;
        const sampleRate = audioBuffer.sampleRate;
        const format = bitDepth === 32 ? 3 : 1; // 3 = float, 1 = PCM
        const bytesPerSample = bitDepth / 8;
        
        const length = audioBuffer.length * numChannels * bytesPerSample;
        const buffer = new ArrayBuffer(44 + length);
        const view = new DataView(buffer);
        
        // Escribir encabezado WAV
        this.writeString(view, 0, 'RIFF');
        view.setUint32(4, 36 + length, true);
        this.writeString(view, 8, 'WAVE');
        this.writeString(view, 12, 'fmt ');
        view.setUint32(16, 16, true); // Tamaño del chunk fmt
        view.setUint16(20, format, true); // Formato de audio
        view.setUint16(22, numChannels, true);
        view.setUint32(24, sampleRate, true);
        view.setUint32(28, sampleRate * numChannels * bytesPerSample, true);
        view.setUint16(32, numChannels * bytesPerSample, true);
        view.setUint16(34, bitDepth, true);
        this.writeString(view, 36, 'data');
        view.setUint32(40, length, true);
        
        // Escribir datos de audio
        const offset = 44;
        
        if (bitDepth === 32) {
            // Float32
            for (let i = 0; i < audioBuffer.length; i++) {
                for (let channel = 0; channel < numChannels; channel++) {
                    const sample = audioBuffer.getChannelData(channel)[i];
                    view.setFloat32(offset + (i * numChannels + channel) * 4, sample, true);
                }
            }
        } else if (bitDepth === 24) {
            // Int24 (PCM)
            for (let i = 0; i < audioBuffer.length; i++) {
                for (let channel = 0; channel < numChannels; channel++) {
                    const sample = audioBuffer.getChannelData(channel)[i];
                    const int24 = Math.max(-8388608, Math.min(8388607, Math.floor(sample * 8388607)));
                    const index = offset + (i * numChannels + channel) * 3;
                    view.setUint8(index, int24 & 0xFF);
                    view.setUint8(index + 1, (int24 >> 8) & 0xFF);
                    view.setUint8(index + 2, (int24 >> 16) & 0xFF);
                }
            }
        } else {
            // Int16 (PCM)
            for (let i = 0; i < audioBuffer.length; i++) {
                for (let channel = 0; channel < numChannels; channel++) {
                    const sample = audioBuffer.getChannelData(channel)[i];
                    const int16 = Math.max(-32768, Math.min(32767, Math.floor(sample * 32767)));
                    view.setInt16(offset + (i * numChannels + channel) * 2, int16, true);
                }
            }
        }
        
        return new Blob([buffer], { type: 'audio/wav' });
    }
    
    writeString(view, offset, string) {
        for (let i = 0; i < string.length; i++) {
            view.setUint8(offset + i, string.charCodeAt(i));
        }
    }
}
