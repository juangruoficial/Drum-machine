/**
 * MIDI Controller Module
 * Handles MIDI Input/Output using Web MIDI API
 * Supports MIDI Learn, Clock Sync, and customizable mapping
 */

class MIDIController {
    constructor(audioEngine) {
        this.audioEngine = audioEngine;
        this.midiAccess = null;
        this.midiInputs = [];
        this.midiOutputs = [];
        this.selectedInput = null;
        this.selectedOutput = null;
        
        // MIDI Learn state
        this.midiLearnActive = false;
        this.midiLearnTarget = null;
        
        // MIDI Clock sync
        this.clockEnabled = false;
        this.clockPulseCount = 0;
        this.lastClockTime = 0;
        this.externalBPM = 120;
        
        // Default MIDI note mapping (General MIDI Drum Map)
        this.noteMapping = {
            36: 'kick',    // C1 - Bass Drum
            38: 'snare',   // D1 - Snare
            42: 'hihat',   // F#1 - Closed Hi-Hat
            40: 'clap',    // E1 - Hand Clap
            45: 'tom',     // A1 - Low Tom
            49: 'cymbal'   // C#2 - Crash Cymbal
        };
        
        // MIDI CC mapping for parameters
        this.ccMapping = {
            // Format: CC_NUMBER: { instrument: 'name', param: 'parameter' }
            // Example: CC 1 (Mod Wheel) -> Kick Pitch
            1: { instrument: 'kick', param: 'pitch', min: 20, max: 200 },
            2: { instrument: 'kick', param: 'decay', min: 0.1, max: 2 },
            3: { instrument: 'kick', param: 'tone', min: 0, max: 1 },
            4: { instrument: 'kick', param: 'character', min: 0, max: 1 },
            
            5: { instrument: 'snare', param: 'pitch', min: 100, max: 400 },
            6: { instrument: 'snare', param: 'decay', min: 0.05, max: 1 },
            7: { instrument: 'snare', param: 'snap', min: 0, max: 1 },
            8: { instrument: 'snare', param: 'character', min: 0, max: 1 }
        };
        
        this.init();
    }
    
    /**
     * Initialize Web MIDI API
     */
    async init() {
        if (!navigator.requestMIDIAccess) {
            console.warn('Web MIDI API not supported in this browser');
            this.showMIDIStatus('MIDI not supported in this browser', 'error');
            return;
        }
        
        try {
            this.midiAccess = await navigator.requestMIDIAccess({ sysex: false });
            console.log('MIDI Access granted');
            
            // Listen for device connection/disconnection
            this.midiAccess.onstatechange = (e) => this.onMIDIStateChange(e);
            
            // Scan for existing devices
            this.scanDevices();
            this.showMIDIStatus('MIDI initialized', 'success');
        } catch (error) {
            console.error('MIDI Access denied:', error);
            this.showMIDIStatus('MIDI access denied', 'error');
        }
    }
    
    /**
     * Scan for MIDI devices
     */
    scanDevices() {
        this.midiInputs = [];
        this.midiOutputs = [];
        
        // Scan inputs
        for (let input of this.midiAccess.inputs.values()) {
            this.midiInputs.push({
                id: input.id,
                name: input.name,
                manufacturer: input.manufacturer,
                device: input
            });
        }
        
        // Scan outputs
        for (let output of this.midiAccess.outputs.values()) {
            this.midiOutputs.push({
                id: output.id,
                name: output.name,
                manufacturer: output.manufacturer,
                device: output
            });
        }
        
        console.log(`Found ${this.midiInputs.length} MIDI inputs, ${this.midiOutputs.length} MIDI outputs`);
        
        // Update UI
        this.updateDeviceLists();
        
        // Auto-connect first device if available
        if (this.midiInputs.length > 0 && !this.selectedInput) {
            this.connectInput(this.midiInputs[0].id);
        }
        if (this.midiOutputs.length > 0 && !this.selectedOutput) {
            this.connectOutput(this.midiOutputs[0].id);
        }
    }
    
    /**
     * Handle MIDI device state changes
     */
    onMIDIStateChange(event) {
        console.log('MIDI State Change:', event.port.name, event.port.state);
        this.scanDevices();
        
        if (event.port.state === 'disconnected') {
            this.showMIDIStatus(`Device disconnected: ${event.port.name}`, 'warning');
        } else if (event.port.state === 'connected') {
            this.showMIDIStatus(`Device connected: ${event.port.name}`, 'success');
        }
    }
    
    /**
     * Connect to MIDI input device
     */
    connectInput(deviceId) {
        const device = this.midiInputs.find(d => d.id === deviceId);
        if (!device) return;
        
        // Disconnect previous device
        if (this.selectedInput) {
            this.selectedInput.device.onmidimessage = null;
        }
        
        // Connect new device
        this.selectedInput = device;
        this.selectedInput.device.onmidimessage = (msg) => this.onMIDIMessage(msg);
        
        console.log('Connected to MIDI Input:', device.name);
        this.showMIDIStatus(`Input: ${device.name}`, 'success');
        
        // Update UI
        document.getElementById('midiInputSelect').value = deviceId;
    }
    
    /**
     * Connect to MIDI output device
     */
    connectOutput(deviceId) {
        const device = this.midiOutputs.find(d => d.id === deviceId);
        if (!device) return;
        
        this.selectedOutput = device;
        console.log('Connected to MIDI Output:', device.name);
        this.showMIDIStatus(`Output: ${device.name}`, 'success');
        
        // Update UI
        document.getElementById('midiOutputSelect').value = deviceId;
    }
    
    /**
     * Handle incoming MIDI messages
     */
    onMIDIMessage(message) {
        const [status, data1, data2] = message.data;
        const command = status >> 4;
        const channel = status & 0x0F;
        
        // Note On (0x9) or Note Off (0x8)
        if (command === 0x9 || command === 0x8) {
            const note = data1;
            const velocity = data2;
            
            // Note On with velocity > 0
            if (command === 0x9 && velocity > 0) {
                this.handleNoteOn(note, velocity);
            }
            // Note Off or Note On with velocity 0
            else {
                this.handleNoteOff(note);
            }
        }
        // Control Change (0xB)
        else if (command === 0xB) {
            const cc = data1;
            const value = data2;
            this.handleControlChange(cc, value);
        }
        // MIDI Clock (0xF8)
        else if (status === 0xF8) {
            this.handleMIDIClock();
        }
        // Start (0xFA)
        else if (status === 0xFA) {
            this.handleMIDIStart();
        }
        // Stop (0xFC)
        else if (status === 0xFC) {
            this.handleMIDIStop();
        }
        
        // MIDI Learn mode
        if (this.midiLearnActive && this.midiLearnTarget) {
            if (command === 0x9 && velocity > 0) {
                this.learnNote(note, this.midiLearnTarget);
            } else if (command === 0xB) {
                this.learnCC(data1, this.midiLearnTarget);
            }
        }
    }
    
    /**
     * Handle MIDI Note On
     */
    handleNoteOn(note, velocity) {
        const instrument = this.noteMapping[note];
        
        if (instrument) {
            // Normalize velocity (0-127) to (0-1) for future use
            const normalizedVelocity = velocity / 127;
            
            // Play instrument
            this.audioEngine.play(instrument);
            
            // Visual feedback
            this.highlightInstrument(instrument);
            
            console.log(`MIDI Note On: ${note} -> ${instrument} (vel: ${velocity})`);
        }
    }
    
    /**
     * Handle MIDI Note Off
     */
    handleNoteOff(note) {
        // Currently not used, but could implement note-off handling
        // for sustained sounds in the future
    }
    
    /**
     * Handle MIDI Control Change
     */
    handleControlChange(cc, value) {
        const mapping = this.ccMapping[cc];
        
        if (mapping) {
            const { instrument, param, min, max } = mapping;
            
            // Map MIDI CC value (0-127) to parameter range
            const normalizedValue = value / 127;
            const paramValue = min + (normalizedValue * (max - min));
            
            // Update parameter
            this.audioEngine.updateParameter(instrument, param, paramValue);
            
            // Update UI
            this.updateParameterUI(instrument, param, paramValue);
            
            console.log(`MIDI CC ${cc}: ${instrument}.${param} = ${paramValue.toFixed(2)}`);
        }
    }
    
    /**
     * Handle MIDI Clock for sync
     */
    handleMIDIClock() {
        if (!this.clockEnabled) return;
        
        this.clockPulseCount++;
        
        // MIDI Clock: 24 pulses per quarter note
        if (this.clockPulseCount >= 24) {
            const now = performance.now();
            
            if (this.lastClockTime > 0) {
                const interval = now - this.lastClockTime;
                this.externalBPM = Math.round(60000 / interval);
                
                // Update BPM display
                this.updateExternalBPM(this.externalBPM);
            }
            
            this.lastClockTime = now;
            this.clockPulseCount = 0;
        }
    }
    
    /**
     * Handle MIDI Start
     */
    handleMIDIStart() {
        if (this.clockEnabled) {
            console.log('MIDI Start received');
            // Trigger sequencer start if needed
            document.getElementById('playSequencer')?.click();
        }
    }
    
    /**
     * Handle MIDI Stop
     */
    handleMIDIStop() {
        if (this.clockEnabled) {
            console.log('MIDI Stop received');
            // Trigger sequencer stop if needed
            document.getElementById('stopSequencer')?.click();
        }
    }
    
    /**
     * Send MIDI Note Out
     */
    sendNoteOut(instrument, velocity = 127) {
        if (!this.selectedOutput) return;
        
        // Find note for instrument
        const note = Object.keys(this.noteMapping).find(
            key => this.noteMapping[key] === instrument
        );
        
        if (note) {
            const noteNumber = parseInt(note);
            
            // Note On (0x90 = channel 1)
            this.selectedOutput.device.send([0x90, noteNumber, velocity]);
            
            // Note Off after 50ms
            setTimeout(() => {
                this.selectedOutput.device.send([0x80, noteNumber, 0]);
            }, 50);
        }
    }
    
    /**
     * Start MIDI Learn mode
     */
    startMIDILearn(target) {
        this.midiLearnActive = true;
        this.midiLearnTarget = target;
        this.showMIDIStatus('MIDI Learn: Play a note or move a control', 'info');
    }
    
    /**
     * Stop MIDI Learn mode
     */
    stopMIDILearn() {
        this.midiLearnActive = false;
        this.midiLearnTarget = null;
        this.showMIDIStatus('MIDI Learn stopped', 'info');
    }
    
    /**
     * Learn MIDI note mapping
     */
    learnNote(note, instrument) {
        this.noteMapping[note] = instrument;
        this.showMIDIStatus(`Learned: Note ${note} -> ${instrument}`, 'success');
        this.stopMIDILearn();
        this.updateMappingDisplay();
    }
    
    /**
     * Learn MIDI CC mapping
     */
    learnCC(cc, target) {
        const { instrument, param, min, max } = target;
        this.ccMapping[cc] = { instrument, param, min, max };
        this.showMIDIStatus(`Learned: CC ${cc} -> ${instrument}.${param}`, 'success');
        this.stopMIDILearn();
        this.updateMappingDisplay();
    }
    
    /**
     * Toggle MIDI Clock sync
     */
    toggleClockSync(enabled) {
        this.clockEnabled = enabled;
        this.clockPulseCount = 0;
        this.lastClockTime = 0;
        console.log('MIDI Clock Sync:', enabled ? 'Enabled' : 'Disabled');
    }
    
    /**
     * Update device lists in UI
     */
    updateDeviceLists() {
        const inputSelect = document.getElementById('midiInputSelect');
        const outputSelect = document.getElementById('midiOutputSelect');
        
        if (!inputSelect || !outputSelect) return;
        
        // Clear existing options
        inputSelect.innerHTML = '<option value="">No Input</option>';
        outputSelect.innerHTML = '<option value="">No Output</option>';
        
        // Add input devices
        this.midiInputs.forEach(device => {
            const option = document.createElement('option');
            option.value = device.id;
            option.textContent = device.name;
            inputSelect.appendChild(option);
        });
        
        // Add output devices
        this.midiOutputs.forEach(device => {
            const option = document.createElement('option');
            option.value = device.id;
            option.textContent = device.name;
            outputSelect.appendChild(option);
        });
        
        // Update device count display
        document.getElementById('midiDeviceCount').textContent = 
            `${this.midiInputs.length} in / ${this.midiOutputs.length} out`;
    }
    
    /**
     * Update mapping display
     */
    updateMappingDisplay() {
        const mappingList = document.getElementById('midiMappingList');
        if (!mappingList) return;
        
        mappingList.innerHTML = '';
        
        // Display note mappings
        Object.entries(this.noteMapping).forEach(([note, instrument]) => {
            const item = document.createElement('div');
            item.className = 'midi-mapping-item';
            item.innerHTML = `
                <span class="midi-note">Note ${note}</span>
                <span class="midi-arrow">→</span>
                <span class="midi-target">${instrument.toUpperCase()}</span>
                <button class="midi-remove-btn" data-note="${note}">✕</button>
            `;
            mappingList.appendChild(item);
        });
    }
    
    /**
     * Highlight instrument on MIDI trigger
     */
    highlightInstrument(instrument) {
        const btn = document.querySelector(`[data-sound="${instrument}"]`);
        if (btn) {
            btn.classList.add('midi-triggered');
            setTimeout(() => btn.classList.remove('midi-triggered'), 100);
        }
    }
    
    /**
     * Update parameter UI
     */
    updateParameterUI(instrument, param, value) {
        const instrumentDiv = document.querySelector(`[data-instrument="${instrument}"]`);
        if (!instrumentDiv) return;
        
        const slider = instrumentDiv.querySelector(`[data-param="${param}"]`);
        const valueSpan = slider?.nextElementSibling;
        
        if (slider) {
            slider.value = value;
            if (valueSpan) {
                valueSpan.textContent = value.toFixed(2);
            }
        }
    }
    
    /**
     * Update external BPM display
     */
    updateExternalBPM(bpm) {
        const bpmDisplay = document.getElementById('midiClockBPM');
        if (bpmDisplay) {
            bpmDisplay.textContent = `${bpm} BPM (MIDI Clock)`;
        }
    }
    
    /**
     * Show MIDI status message
     */
    showMIDIStatus(message, type = 'info') {
        const statusEl = document.getElementById('midiStatus');
        if (!statusEl) return;
        
        statusEl.textContent = message;
        statusEl.className = `midi-status ${type}`;
        
        // Auto-hide after 3 seconds for success/info
        if (type === 'success' || type === 'info') {
            setTimeout(() => {
                statusEl.textContent = '';
                statusEl.className = 'midi-status';
            }, 3000);
        }
    }
    
    /**
     * Export MIDI mapping configuration
     */
    exportMapping() {
        const config = {
            noteMapping: this.noteMapping,
            ccMapping: this.ccMapping
        };
        
        const blob = new Blob([JSON.stringify(config, null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'tr08-midi-mapping.json';
        a.click();
        URL.revokeObjectURL(url);
    }
    
    /**
     * Import MIDI mapping configuration
     */
    async importMapping(file) {
        try {
            const text = await file.text();
            const config = JSON.parse(text);
            
            if (config.noteMapping) {
                this.noteMapping = config.noteMapping;
            }
            if (config.ccMapping) {
                this.ccMapping = config.ccMapping;
            }
            
            this.updateMappingDisplay();
            this.showMIDIStatus('MIDI mapping imported', 'success');
        } catch (error) {
            console.error('Failed to import MIDI mapping:', error);
            this.showMIDIStatus('Failed to import mapping', 'error');
        }
    }
    
    /**
     * Get MIDI access status
     */
    isAvailable() {
        return this.midiAccess !== null;
    }
    
    /**
     * Get connection status
     */
    isConnected() {
        return this.selectedInput !== null || this.selectedOutput !== null;
    }
}
