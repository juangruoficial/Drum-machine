/**
 * Effects Processor Module (V8)
 * Individual effects chain per instrument: Reverb, Delay, Distortion, Saturation
 * Professional audio processing using Web Audio API
 */

class EffectsProcessor {
    constructor(audioContext) {
        this.audioContext = audioContext;
        
        // Effects chains per instrument
        this.effectsChains = {};
        
        // Initialize chains for all instruments
        const instruments = ['kick', 'snare', 'hihat', 'clap', 'tom', 'cymbal'];
        instruments.forEach(instrument => {
            this.effectsChains[instrument] = this.createEffectsChain(instrument);
        });
        
        // Impulse responses for reverb
        this.impulseResponses = {};
        this.generateImpulseResponses();
    }
    
    /**
     * Create effects chain for an instrument
     */
    createEffectsChain(instrument) {
        const chain = {
            // Input/Output nodes
            input: this.audioContext.createGain(),
            output: this.audioContext.createGain(),
            
            // Effect nodes
            reverb: this.createReverbEffect(),
            delay: this.createDelayEffect(),
            distortion: this.createDistortionEffect(),
            saturation: this.createSaturationEffect(),
            
            // Effect parameters
            params: {
                reverb: {
                    mix: 0,
                    roomSize: 0.5,
                    decayTime: 2,
                    type: 'room',
                    bypass: true
                },
                delay: {
                    time: 0.25,
                    feedback: 0.3,
                    mix: 0,
                    bypass: true
                },
                distortion: {
                    drive: 0.5,
                    type: 'soft',
                    mix: 0,
                    bypass: true
                },
                saturation: {
                    amount: 0.5,
                    type: 'tape',
                    warmth: 0.5,
                    bypass: true
                }
            }
        };
        
        // Connect effects chain
        this.connectEffectsChain(chain);
        
        return chain;
    }
    
    /**
     * Connect effects in series
     */
    connectEffectsChain(chain) {
        // Chain: Input → Reverb → Delay → Distortion → Saturation → Output
        chain.input.connect(chain.reverb.input);
        chain.reverb.output.connect(chain.delay.input);
        chain.delay.output.connect(chain.distortion.input);
        chain.distortion.output.connect(chain.saturation.input);
        chain.saturation.output.connect(chain.output);
    }
    
    /**
     * Create Reverb effect
     */
    createReverbEffect() {
        const reverb = {
            input: this.audioContext.createGain(),
            output: this.audioContext.createGain(),
            convolver: this.audioContext.createConvolver(),
            dryGain: this.audioContext.createGain(),
            wetGain: this.audioContext.createGain()
        };
        
        // Dry path
        reverb.input.connect(reverb.dryGain);
        reverb.dryGain.connect(reverb.output);
        reverb.dryGain.gain.value = 1;
        
        // Wet path (reverb)
        reverb.input.connect(reverb.convolver);
        reverb.convolver.connect(reverb.wetGain);
        reverb.wetGain.connect(reverb.output);
        reverb.wetGain.gain.value = 0;
        
        return reverb;
    }
    
    /**
     * Create Delay effect
     */
    createDelayEffect() {
        const delay = {
            input: this.audioContext.createGain(),
            output: this.audioContext.createGain(),
            delayNode: this.audioContext.createDelay(2.0),
            feedbackGain: this.audioContext.createGain(),
            dryGain: this.audioContext.createGain(),
            wetGain: this.audioContext.createGain(),
            filter: this.audioContext.createBiquadFilter()
        };
        
        // Dry path
        delay.input.connect(delay.dryGain);
        delay.dryGain.connect(delay.output);
        delay.dryGain.gain.value = 1;
        
        // Wet path (delay)
        delay.input.connect(delay.delayNode);
        delay.delayNode.connect(delay.filter);
        
        // Filter for warmth (damping)
        delay.filter.type = 'lowpass';
        delay.filter.frequency.value = 4000;
        delay.filter.Q.value = 1;
        
        delay.filter.connect(delay.wetGain);
        delay.wetGain.connect(delay.output);
        delay.wetGain.gain.value = 0;
        
        // Feedback loop
        delay.filter.connect(delay.feedbackGain);
        delay.feedbackGain.connect(delay.delayNode);
        delay.feedbackGain.gain.value = 0;
        
        // Default delay time
        delay.delayNode.delayTime.value = 0.25;
        
        return delay;
    }
    
    /**
     * Create Distortion effect
     */
    createDistortionEffect() {
        const distortion = {
            input: this.audioContext.createGain(),
            output: this.audioContext.createGain(),
            waveshaper: this.audioContext.createWaveShaper(),
            preGain: this.audioContext.createGain(),
            postGain: this.audioContext.createGain(),
            dryGain: this.audioContext.createGain(),
            wetGain: this.audioContext.createGain(),
            filter: this.audioContext.createBiquadFilter()
        };
        
        // Dry path
        distortion.input.connect(distortion.dryGain);
        distortion.dryGain.connect(distortion.output);
        distortion.dryGain.gain.value = 1;
        
        // Wet path (distortion)
        distortion.input.connect(distortion.preGain);
        distortion.preGain.connect(distortion.waveshaper);
        distortion.waveshaper.connect(distortion.filter);
        
        // Filter to tame harsh frequencies
        distortion.filter.type = 'lowpass';
        distortion.filter.frequency.value = 8000;
        distortion.filter.Q.value = 0.5;
        
        distortion.filter.connect(distortion.postGain);
        distortion.postGain.connect(distortion.wetGain);
        distortion.wetGain.connect(distortion.output);
        distortion.wetGain.gain.value = 0;
        
        // Set default waveshaper curve
        this.updateDistortionCurve(distortion, 0.5, 'soft');
        
        return distortion;
    }
    
    /**
     * Create Saturation effect (Analog console emulation)
     */
    createSaturationEffect() {
        const saturation = {
            input: this.audioContext.createGain(),
            output: this.audioContext.createGain(),
            waveshaper: this.audioContext.createWaveShaper(),
            preGain: this.audioContext.createGain(),
            postGain: this.audioContext.createGain(),
            filter: this.audioContext.createBiquadFilter()
        };
        
        // Saturation chain
        saturation.input.connect(saturation.preGain);
        saturation.preGain.connect(saturation.waveshaper);
        saturation.waveshaper.connect(saturation.filter);
        
        // Warmth filter (gentle low-pass + resonance)
        saturation.filter.type = 'lowshelf';
        saturation.filter.frequency.value = 200;
        saturation.filter.gain.value = 2;
        
        saturation.filter.connect(saturation.postGain);
        saturation.postGain.connect(saturation.output);
        
        // Set default saturation curve (tape emulation)
        this.updateSaturationCurve(saturation, 0.5, 'tape', 0.5);
        
        return saturation;
    }
    
    /**
     * Generate impulse responses for reverb
     */
    generateImpulseResponses() {
        // Room (small, tight)
        this.impulseResponses.room = this.generateImpulseResponse(0.5, 0.3, false);
        
        // Hall (large, spacious)
        this.impulseResponses.hall = this.generateImpulseResponse(2.0, 0.5, true);
        
        // Plate (bright, metallic)
        this.impulseResponses.plate = this.generateImpulseResponse(1.5, 0.4, true);
    }
    
    /**
     * Generate algorithmic impulse response
     */
    generateImpulseResponse(duration, decay, bright = false) {
        const sampleRate = this.audioContext.sampleRate;
        const length = sampleRate * duration;
        const impulse = this.audioContext.createBuffer(2, length, sampleRate);
        
        for (let channel = 0; channel < 2; channel++) {
            const channelData = impulse.getChannelData(channel);
            
            for (let i = 0; i < length; i++) {
                // Exponential decay envelope
                const envelope = Math.exp(-i / (sampleRate * decay));
                
                // Random noise
                const noise = (Math.random() * 2 - 1) * envelope;
                
                // Add some early reflections
                let reflection = 0;
                if (i > 0 && i % Math.floor(sampleRate * 0.01) === 0) {
                    reflection = (Math.random() * 2 - 1) * envelope * 0.5;
                }
                
                // Brightness factor (high-frequency content)
                const brightness = bright ? 1.0 : Math.exp(-i / (sampleRate * 0.1));
                
                channelData[i] = (noise + reflection) * brightness * 0.5;
            }
        }
        
        return impulse;
    }
    
    /**
     * Update distortion waveshaper curve
     */
    updateDistortionCurve(distortion, drive, type) {
        const samples = 1024;
        const curve = new Float32Array(samples);
        const amount = drive * 100;
        
        for (let i = 0; i < samples; i++) {
            const x = (i / samples) * 2 - 1;
            
            switch(type) {
                case 'soft':
                    // Soft clipping (tanh)
                    curve[i] = Math.tanh(x * (1 + amount * 2));
                    break;
                    
                case 'hard':
                    // Hard clipping
                    const threshold = 1 / (1 + amount);
                    if (x > threshold) {
                        curve[i] = threshold;
                    } else if (x < -threshold) {
                        curve[i] = -threshold;
                    } else {
                        curve[i] = x;
                    }
                    break;
                    
                case 'fuzz':
                    // Fuzz (asymmetric clipping)
                    const fuzzAmount = 1 + amount * 5;
                    curve[i] = Math.sign(x) * (1 - Math.exp(-Math.abs(x) * fuzzAmount));
                    break;
                    
                default:
                    curve[i] = x;
            }
        }
        
        distortion.waveshaper.curve = curve;
        
        // Adjust pre/post gain
        distortion.preGain.gain.value = 1 + drive * 2;
        distortion.postGain.gain.value = 1 / (1 + drive);
    }
    
    /**
     * Update saturation waveshaper curve
     */
    updateSaturationCurve(saturation, amount, type, warmth) {
        const samples = 1024;
        const curve = new Float32Array(samples);
        const intensity = amount * 3;
        
        for (let i = 0; i < samples; i++) {
            const x = (i / samples) * 2 - 1;
            
            switch(type) {
                case 'tape':
                    // Tape saturation (smooth, warm)
                    curve[i] = x / (1 + Math.abs(x) * intensity);
                    break;
                    
                case 'tube':
                    // Tube saturation (harmonically rich)
                    const tube = Math.tanh(x * (1 + intensity));
                    const harmonic = Math.sin(x * Math.PI) * 0.1 * intensity;
                    curve[i] = tube + harmonic;
                    break;
                    
                case 'console':
                    // Console saturation (subtle, musical)
                    const console = x + Math.sin(x * 2) * 0.05 * intensity;
                    curve[i] = Math.tanh(console);
                    break;
                    
                default:
                    curve[i] = x;
            }
        }
        
        saturation.waveshaper.curve = curve;
        
        // Adjust warmth (low-shelf filter)
        saturation.filter.gain.value = warmth * 4;
        
        // Adjust gain compensation
        saturation.preGain.gain.value = 1 + amount * 0.5;
        saturation.postGain.gain.value = 1 / (1 + amount * 0.3);
    }
    
    /**
     * Get effects chain for an instrument
     */
    getChain(instrument) {
        return this.effectsChains[instrument];
    }
    
    /**
     * Update effect parameter
     */
    updateEffect(instrument, effect, param, value) {
        const chain = this.effectsChains[instrument];
        if (!chain) return;
        
        // Update parameter
        chain.params[effect][param] = value;
        
        // Apply parameter change
        this.applyEffectParameter(chain, effect, param, value);
    }
    
    /**
     * Alias for updateEffect (for compatibility)
     */
    updateEffectParam(instrument, effect, param, value) {
        this.updateEffect(instrument, effect, param, value);
    }
    
    /**
     * Apply effect parameter change
     */
    applyEffectParameter(chain, effect, param, value) {
        const fx = chain[effect];
        const params = chain.params[effect];
        
        // Note: We always update internal parameters and audio nodes
        // Mix/output is controlled by bypass state
        const isBypassed = params.bypass;
        
        switch(effect) {
            case 'reverb':
                if (param === 'mix') {
                    // Always update the parameter, bypass controls output
                    if (!isBypassed) {
                        fx.wetGain.gain.setValueAtTime(value, this.audioContext.currentTime);
                        fx.dryGain.gain.setValueAtTime(1 - value, this.audioContext.currentTime);
                    }
                    // If bypassed, wet is already 0 from toggleBypass
                } else if (param === 'type') {
                    fx.convolver.buffer = this.impulseResponses[value];
                } else if (param === 'roomSize' || param === 'decayTime') {
                    // Regenerate impulse response
                    const decay = params.decayTime / 5; // Normalize to 0-1
                    const duration = params.roomSize * 3; // 0-3 seconds
                    const bright = params.type === 'plate';
                    fx.convolver.buffer = this.generateImpulseResponse(duration, decay, bright);
                } else if (param === 'bypass') {
                    // Handle bypass parameter
                    this.toggleBypass(chain, 'reverb', value);
                }
                break;
                
            case 'delay':
                if (param === 'time') {
                    // Always update delay time
                    fx.delayNode.delayTime.setValueAtTime(value, this.audioContext.currentTime);
                } else if (param === 'feedback') {
                    // Always update feedback
                    fx.feedbackGain.gain.setValueAtTime(value, this.audioContext.currentTime);
                } else if (param === 'mix') {
                    // Update mix if not bypassed
                    if (!isBypassed) {
                        fx.wetGain.gain.setValueAtTime(value, this.audioContext.currentTime);
                        fx.dryGain.gain.setValueAtTime(1 - value, this.audioContext.currentTime);
                    }
                } else if (param === 'bypass') {
                    this.toggleBypass(chain, 'delay', value);
                }
                break;
                
            case 'distortion':
                if (param === 'drive' || param === 'type') {
                    // Always update waveshaper curve
                    this.updateDistortionCurve(fx, params.drive, params.type);
                } else if (param === 'mix') {
                    // Update mix if not bypassed
                    if (!isBypassed) {
                        fx.wetGain.gain.setValueAtTime(value, this.audioContext.currentTime);
                        fx.dryGain.gain.setValueAtTime(1 - value, this.audioContext.currentTime);
                    }
                } else if (param === 'bypass') {
                    this.toggleBypass(chain, 'distortion', value);
                }
                break;
                
            case 'saturation':
                if (param === 'amount' || param === 'type' || param === 'warmth') {
                    // Always update saturation curve and filters
                    this.updateSaturationCurve(fx, params.amount, params.type, params.warmth);
                    // Apply gain if not bypassed
                    if (!isBypassed) {
                        fx.preGain.gain.setValueAtTime(1 + params.amount * 0.5, this.audioContext.currentTime);
                    }
                } else if (param === 'bypass') {
                    this.toggleBypass(chain, 'saturation', value);
                }
                break;
        }
    }
    
    /**
     * Toggle effect bypass (can accept chain or instrument)
     */
    toggleBypass(instrumentOrChain, effect, bypass) {
        // Handle both chain object and instrument string
        const chain = typeof instrumentOrChain === 'string' 
            ? this.effectsChains[instrumentOrChain] 
            : instrumentOrChain;
            
        if (!chain) return;
        
        chain.params[effect].bypass = bypass;
        
        const now = this.audioContext.currentTime;
        
        // When bypassed, set effect to 0 mix (for reverb, delay, distortion)
        if (['reverb', 'delay', 'distortion'].includes(effect)) {
            const fx = chain[effect];
            if (bypass) {
                fx.wetGain.gain.setValueAtTime(0, now);
                fx.dryGain.gain.setValueAtTime(1, now);
            } else {
                const mix = chain.params[effect].mix;
                fx.wetGain.gain.setValueAtTime(mix, now);
                fx.dryGain.gain.setValueAtTime(1 - mix, now);
            }
        }
        
        // For saturation, use pre-gain to bypass
        if (effect === 'saturation') {
            const fx = chain[effect];
            if (bypass) {
                // Set very low gain to bypass effect while keeping dry signal
                fx.preGain.gain.setValueAtTime(0.0001, now);
            } else {
                // Restore proper gain based on amount
                const amount = chain.params.saturation.amount;
                fx.preGain.gain.setValueAtTime(1 + amount * 0.5, now);
            }
        }
    }
    
    /**
     * Get all effect parameters for an instrument
     */
    getEffectParams(instrument) {
        return this.effectsChains[instrument]?.params || {};
    }
    
    /**
     * Reset all effects for an instrument
     */
    resetEffects(instrument) {
        const chain = this.effectsChains[instrument];
        if (!chain) return;
        
        ['reverb', 'delay', 'distortion', 'saturation'].forEach(effect => {
            this.toggleBypass(instrument, effect, true);
        });
    }
    
    /**
     * Load effect preset
     */
    loadEffectPreset(instrument, preset) {
        const chain = this.effectsChains[instrument];
        if (!chain || !preset) return;
        
        Object.keys(preset).forEach(effect => {
            const effectParams = preset[effect];
            Object.keys(effectParams).forEach(param => {
                this.updateEffect(instrument, effect, param, effectParams[param]);
            });
        });
    }
}
