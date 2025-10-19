/**
 * Main Application Controller
 * Conecta todos los módulos y maneja la interacción del usuario
 */

let audioEngine;
let visualizer;
let exporter;
let sequencer;
let presetLibrary;
let songMode;
let midiController;
let currentInstrument = null;
let currentGenre = null;
let pendingPresetAdd = false;
let currentEffectsInstrument = 'kick'; // Para el panel de efectos

// Mapeo de valores de character a etiquetas por instrumento
const characterLabels = {
    kick: {
        0: 'Soft',
        0.5: 'Punchy',
        1: 'Hard'
    },
    snare: {
        0: 'Tight',
        0.5: 'Crispy',
        1: 'Snapy'
    },
    hihat: {
        0: 'Closed',
        0.5: 'Semi-Open',
        1: 'Sizzle'
    },
    clap: {
        0: 'Tight',
        0.5: 'Natural',
        1: 'Roomy'
    },
    tom: {
        0: 'Dry',
        0.5: 'Warm',
        1: 'Boomy'
    },
    cymbal: {
        0: 'Dark',
        0.5: 'Bright',
        1: 'Trashy'
    }
};

// Inicializar la aplicación
document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

function initializeApp() {
    // Crear instancias de los módulos
    audioEngine = new AudioEngine();
    visualizer = new WaveformVisualizer('waveformCanvas', audioEngine.getAnalyser());
    exporter = new AudioExporter(audioEngine);
    sequencer = new Sequencer(audioEngine);
    presetLibrary = new PresetLibrary();
    songMode = new SongMode(sequencer, presetLibrary);
    midiController = new MIDIController(audioEngine);
    
    // Configurar event listeners
    setupInstrumentControls();
    setupMasterControls();
    setupExportControls();
    setupSequencerControls();
    setupPresetLibrary();
    setupSongMode();
    setupMIDIControls();
    setupEffectsControls();
    
    console.log('TR-08 Replica V8 con Effects Processor inicializada');
}

/**
 * Configura los controles de instrumentos
 */
function setupInstrumentControls() {
    // Botones de reproducción
    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(button => {
        button.addEventListener('click', (e) => {
            const instrument = e.target.dataset.sound;
            playInstrument(instrument);
            
            // Efecto visual en el botón
            button.classList.add('active');
            setTimeout(() => button.classList.remove('active'), 100);
        });
    });
    
    // Controles deslizantes (sliders)
    const instruments = document.querySelectorAll('.instrument');
    instruments.forEach(instrumentDiv => {
        const instrumentName = instrumentDiv.dataset.instrument;
        const sliders = instrumentDiv.querySelectorAll('.slider');
        
        sliders.forEach(slider => {
            const param = slider.dataset.param;
            const valueSpan = slider.nextElementSibling;
            
            // Actualizar valor mostrado y parámetro del motor de audio
            slider.addEventListener('input', (e) => {
                const value = parseFloat(e.target.value);
                valueSpan.textContent = value.toFixed(2);
                audioEngine.updateParameter(instrumentName, param, value);
                
                // Actualizar etiqueta de character si es el parámetro character
                if (param === 'character') {
                    updateCharacterLabel(instrumentName, value, instrumentDiv);
                }
                
                // Re-renderizar automáticamente el sonido para mostrar cambios
                playInstrument(instrumentName);
            });
            
            // También manejar cambio al soltar
            slider.addEventListener('change', (e) => {
                const value = parseFloat(e.target.value);
                audioEngine.updateParameter(instrumentName, param, value);
            });
        });
    });
}

/**
 * Configura los controles maestros
 */
function setupMasterControls() {
    // Control de volumen master
    const masterVolume = document.getElementById('masterVolume');
    const volumeValue = masterVolume.nextElementSibling;
    
    masterVolume.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        volumeValue.textContent = value.toFixed(2);
        audioEngine.setMasterVolume(value);
    });
    
    // Control de reverb master
    const masterReverb = document.getElementById('masterReverb');
    const reverbValue = masterReverb.nextElementSibling;
    
    masterReverb.addEventListener('input', (e) => {
        const value = parseFloat(e.target.value);
        reverbValue.textContent = value.toFixed(2);
        audioEngine.setReverb(value);
    });
}

/**
 * Configura los controles de exportación
 */
function setupExportControls() {
    const exportBtn = document.getElementById('exportBtn');
    const exportStatus = document.getElementById('exportStatus');
    
    exportBtn.addEventListener('click', async () => {
        if (!currentInstrument) {
            showExportStatus('Por favor, reproduce un instrumento primero', 'error');
            return;
        }
        
        exportBtn.disabled = true;
        showExportStatus('Renderizando audio...', 'loading');
        
        try {
            const sampleRate = parseInt(document.getElementById('sampleRate').value);
            const bitDepth = parseInt(document.getElementById('bitDepth').value);
            const duration = parseFloat(document.getElementById('exportDuration').value);
            
            // Exportar el audio
            const blob = await exporter.exportAudio(currentInstrument, sampleRate, bitDepth, duration);
            
            // Crear enlace de descarga
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `${currentInstrument}_${sampleRate}Hz_${bitDepth}bit.wav`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            showExportStatus('Audio exportado exitosamente!', 'success');
            
        } catch (error) {
            console.error('Error al exportar:', error);
            showExportStatus('Error al exportar audio', 'error');
        } finally {
            exportBtn.disabled = false;
        }
    });
}

/**
 * Reproduce un instrumento
 */
function playInstrument(instrument) {
    currentInstrument = instrument;
    audioEngine.play(instrument);
}

/**
 * Actualiza la etiqueta de character dinámicamente
 */
function updateCharacterLabel(instrument, value, instrumentDiv) {
    const labels = characterLabels[instrument];
    if (!labels) return;
    
    // Encontrar la etiqueta más cercana al valor
    let closestLabel = labels[0.5]; // default
    let minDiff = 1;
    
    for (const [threshold, label] of Object.entries(labels)) {
        const diff = Math.abs(parseFloat(threshold) - value);
        if (diff < minDiff) {
            minDiff = diff;
            closestLabel = label;
        }
    }
    
    // Actualizar el texto de la etiqueta
    const characterLabelEl = instrumentDiv.querySelector('.character-label');
    if (characterLabelEl) {
        characterLabelEl.textContent = closestLabel;
    }
}

/**
 * Muestra estado de exportación
 */
function showExportStatus(message, type) {
    const exportStatus = document.getElementById('exportStatus');
    exportStatus.textContent = message;
    exportStatus.className = 'export-status ' + type;
    
    if (type === 'success' || type === 'error') {
        setTimeout(() => {
            exportStatus.textContent = '';
            exportStatus.className = 'export-status';
        }, 3000);
    }
}

/**
 * Soporte para teclado QWERTY como pads
 */
document.addEventListener('keydown', (e) => {
    const keyMap = {
        'q': 'kick',
        'w': 'snare',
        'e': 'hihat',
        'a': 'clap',
        's': 'tom',
        'd': 'cymbal'
    };
    
    const instrument = keyMap[e.key.toLowerCase()];
    if (instrument && !e.repeat) {
        playInstrument(instrument);
        
        // Resaltar botón visualmente
        const button = document.querySelector(`[data-sound="${instrument}"]`);
        if (button) {
            button.classList.add('active');
            setTimeout(() => button.classList.remove('active'), 100);
        }
    }
});

/**
 * Configura los controles del secuenciador
 */
function setupSequencerControls() {
    // Controles de transporte
    const playBtn = document.getElementById('playSequencer');
    const stopBtn = document.getElementById('stopSequencer');
    const resetBtn = document.getElementById('resetSequencer');
    const bpmInput = document.getElementById('bpmInput');
    const bpmValue = document.getElementById('bpmValue');
    
    playBtn.addEventListener('click', () => {
        sequencer.play();
        playBtn.classList.add('playing');
    });
    
    stopBtn.addEventListener('click', () => {
        sequencer.stop();
        playBtn.classList.remove('playing');
    });
    
    resetBtn.addEventListener('click', () => {
        sequencer.reset();
        playBtn.classList.remove('playing');
    });
    
    bpmInput.addEventListener('input', (e) => {
        const bpm = parseInt(e.target.value);
        sequencer.setBPM(bpm);
        bpmValue.textContent = bpm;
    });
    
    // Botones de pasos del secuenciador
    const sequencerRows = document.querySelectorAll('.sequencer-row');
    sequencerRows.forEach(row => {
        const instrument = row.dataset.instrument;
        const stepButtons = row.querySelectorAll('.step');
        
        stepButtons.forEach(button => {
            const step = parseInt(button.dataset.step);
            
            button.addEventListener('click', () => {
                sequencer.toggleStep(instrument, step);
                button.classList.toggle('active');
            });
        });
    });
    
    // Controles de patrones
    const saveBtn = document.getElementById('savePattern');
    const clearBtn = document.getElementById('clearPattern');
    const loadBtn = document.getElementById('loadPattern');
    const deleteBtn = document.getElementById('deletePattern');
    const patternNameInput = document.getElementById('patternName');
    const patternSelect = document.getElementById('patternSelect');
    
    // Guardar patrón
    saveBtn.addEventListener('click', () => {
        const name = patternNameInput.value;
        const result = sequencer.savePattern(name);
        
        if (result.success) {
            alert(result.message);
            updatePatternSelect();
            patternNameInput.value = '';
        } else {
            alert(result.message);
        }
    });
    
    // Limpiar patrón
    clearBtn.addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres limpiar el patrón actual?')) {
            sequencer.clearPattern();
            updateSequencerUI();
        }
    });
    
    // Cargar patrón
    loadBtn.addEventListener('click', () => {
        const name = patternSelect.value;
        if (!name) {
            alert('Por favor selecciona un patrón');
            return;
        }
        
        const result = sequencer.loadPattern(name);
        if (result.success) {
            updateSequencerUI();
            bpmInput.value = result.bpm;
            bpmValue.textContent = result.bpm;
            alert(result.message);
        } else {
            alert(result.message);
        }
    });
    
    // Eliminar patrón
    deleteBtn.addEventListener('click', () => {
        const name = patternSelect.value;
        if (!name) {
            alert('Por favor selecciona un patrón');
            return;
        }
        
        if (confirm(`¿Estás seguro de que quieres eliminar el patrón "${name}"?`)) {
            const result = sequencer.deletePattern(name);
            if (result.success) {
                updatePatternSelect();
                alert(result.message);
            } else {
                alert(result.message);
            }
        }
    });
    
    // Inicializar lista de patrones
    updatePatternSelect();
}

/**
 * Actualiza la UI del secuenciador basándose en el patrón actual
 */
function updateSequencerUI() {
    const sequencerRows = document.querySelectorAll('.sequencer-row');
    sequencerRows.forEach(row => {
        const instrument = row.dataset.instrument;
        const stepButtons = row.querySelectorAll('.step');
        
        stepButtons.forEach(button => {
            const step = parseInt(button.dataset.step);
            const isActive = sequencer.getStepState(instrument, step);
            
            if (isActive) {
                button.classList.add('active');
            } else {
                button.classList.remove('active');
            }
        });
    });
}

/**
 * Actualiza el selector de patrones guardados
 */
function updatePatternSelect() {
    const patternSelect = document.getElementById('patternSelect');
    const patterns = sequencer.getSavedPatternNames();
    
    // Limpiar opciones existentes excepto la primera
    patternSelect.innerHTML = '<option value="">Select Pattern...</option>';
    
    // Agregar patrones guardados
    patterns.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        patternSelect.appendChild(option);
    });
}

/**
 * Configura la biblioteca de presets
 */
function setupPresetLibrary() {
    const toggleBtn = document.getElementById('togglePresets');
    const presetLibraryDiv = document.getElementById('presetLibrary');
    const genreTabs = document.getElementById('genreTabs');
    
    // Toggle visibility
    toggleBtn.addEventListener('click', () => {
        presetLibraryDiv.classList.toggle('hidden');
        toggleBtn.textContent = presetLibraryDiv.classList.contains('hidden') 
            ? 'Show Presets' 
            : 'Hide Presets';
    });
    
    // Generar tabs de géneros
    const genres = presetLibrary.getGenres();
    genres.forEach((genre, index) => {
        const tab = document.createElement('button');
        tab.className = 'genre-tab';
        tab.textContent = genre;
        tab.dataset.genre = genre;
        
        if (index === 0) {
            tab.classList.add('active');
            currentGenre = genre;
            loadGenrePresets(genre);
        }
        
        tab.addEventListener('click', () => {
            // Actualizar tabs activos
            document.querySelectorAll('.genre-tab').forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Cargar presets del género
            currentGenre = genre;
            loadGenrePresets(genre);
        });
        
        genreTabs.appendChild(tab);
    });
}

/**
 * Carga los presets de un género específico
 */
function loadGenrePresets(genre) {
    const descriptionDiv = document.getElementById('genreDescription');
    const presetGrid = document.getElementById('presetGrid');
    
    // Actualizar descripción
    descriptionDiv.textContent = presetLibrary.getGenreDescription(genre);
    
    // Limpiar grid
    presetGrid.innerHTML = '';
    
    // Obtener patrones del género
    const patterns = presetLibrary.getPatternsByGenre(genre);
    
    // Crear cards de presets
    patterns.forEach(preset => {
        const card = document.createElement('div');
        card.className = 'preset-card';
        
        card.innerHTML = `
            <div class="preset-card-header">
                <h3>${preset.name}</h3>
                <span class="preset-bpm">${preset.bpm} BPM</span>
            </div>
            <div class="preset-card-body">
                <div class="preset-pattern-preview">
                    ${generatePatternPreview(preset.pattern)}
                </div>
            </div>
            <div class="preset-card-footer">
                <button class="load-preset-btn" data-genre="${genre}" data-preset="${preset.name}">
                    Load Pattern
                </button>
            </div>
        `;
        
        presetGrid.appendChild(card);
    });
    
    // Agregar event listeners a los botones de carga
    document.querySelectorAll('.load-preset-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            const genre = btn.dataset.genre;
            const presetName = btn.dataset.preset;
            loadPresetToSequencer(genre, presetName);
        });
    });
}

/**
 * Genera una vista previa visual del patrón
 */
function generatePatternPreview(pattern) {
    const instruments = ['kick', 'snare', 'hihat'];
    let html = '<div class="pattern-preview-grid">';
    
    instruments.forEach(instrument => {
        html += `<div class="pattern-preview-row">`;
        html += `<span class="preview-label">${instrument[0].toUpperCase()}</span>`;
        
        for (let i = 0; i < 16; i++) {
            const active = pattern[instrument][i] === 1;
            html += `<span class="preview-step ${active ? 'active' : ''}"></span>`;
        }
        
        html += '</div>';
    });
    
    html += '</div>';
    return html;
}

/**
 * Carga un preset al secuenciador
 */
function loadPresetToSequencer(genre, presetName) {
    const preset = presetLibrary.getPreset(genre, presetName);
    
    if (!preset) {
        alert('Preset no encontrado');
        return;
    }
    
    // Detener secuenciador si está reproduciendo
    if (sequencer.isPlaying) {
        sequencer.stop();
        document.getElementById('playSequencer').classList.remove('playing');
    }
    
    // Convertir patrón a booleanos
    const convertedPattern = presetLibrary.convertPatternToBooleans(preset.pattern);
    
    // Cargar patrón al secuenciador
    sequencer.pattern = convertedPattern;
    
    // Actualizar BPM
    sequencer.setBPM(preset.bpm);
    document.getElementById('bpmInput').value = preset.bpm;
    document.getElementById('bpmValue').textContent = preset.bpm;
    
    // Aplicar preset de sonido si existe
    if (preset.soundPreset) {
        applySoundPreset(preset.soundPreset);
    }
    
    // Actualizar UI del secuenciador
    updateSequencerUI();
    
    // Mostrar mensaje de confirmación
    showPresetLoadedMessage(preset.name, genre);
}

/**
 * Aplica configuraciones de sonido de un preset
 */
function applySoundPreset(soundPreset) {
    let updatedCount = 0;
    
    for (const instrument in soundPreset) {
        const params = soundPreset[instrument];
        const instrumentDiv = document.querySelector(`[data-instrument="${instrument}"]`);
        
        for (const param in params) {
            audioEngine.updateParameter(instrument, param, params[param]);
            
            // Actualizar UI de sliders
            if (instrumentDiv) {
                const slider = instrumentDiv.querySelector(`[data-param="${param}"]`);
                const valueSpan = slider?.nextElementSibling;
                
                if (slider) {
                    slider.value = params[param];
                    if (valueSpan) {
                        valueSpan.textContent = params[param].toFixed(2);
                    }
                    
                    // Actualizar etiqueta de character si es necesario
                    if (param === 'character') {
                        updateCharacterLabel(instrument, params[param], instrumentDiv);
                    }
                    
                    // Feedback visual: animar slider
                    slider.classList.add('preset-updated');
                    setTimeout(() => slider.classList.remove('preset-updated'), 600);
                    
                    updatedCount++;
                }
            }
        }
    }
    
    // Mostrar notificación con número de parámetros actualizados
    if (updatedCount > 0) {
        showParamUpdateNotification(updatedCount);
    }
}

/**
 * Muestra notificación de parámetros actualizados
 */
function showParamUpdateNotification(count) {
    const notification = document.createElement('div');
    notification.className = 'param-notification';
    notification.innerHTML = `
        <span class="notification-icon">🎛️</span>
        <span class="notification-text">${count} parameters updated</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 2000);
}

/**
 * Muestra mensaje de preset cargado
 */
function showPresetLoadedMessage(presetName, genre) {
    // Crear elemento de notificación
    const notification = document.createElement('div');
    notification.className = 'preset-notification';
    notification.innerHTML = `
        <span class="notification-icon">✓</span>
        <span class="notification-text">Loaded: <strong>${presetName}</strong> (${genre})</span>
    `;
    
    document.body.appendChild(notification);
    
    // Animar entrada
    setTimeout(() => notification.classList.add('show'), 10);
    
    // Remover después de 3 segundos
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

/**
 * Configura el Song Mode
 */
function setupSongMode() {
    const toggleBtn = document.getElementById('toggleSongMode');
    const songModeContent = document.getElementById('songModeContent');
    const playSongBtn = document.getElementById('playSong');
    const stopSongBtn = document.getElementById('stopSong');
    
    // Toggle visibility
    toggleBtn.addEventListener('click', () => {
        songModeContent.classList.toggle('hidden');
        toggleBtn.textContent = songModeContent.classList.contains('hidden')
            ? 'Show Song Mode'
            : 'Hide Song Mode';
    });
    
    // Play song
    playSongBtn.addEventListener('click', async () => {
        const success = await songMode.play();
        if (success) {
            playSongBtn.classList.add('playing');
            playSongBtn.disabled = true;
        } else {
            alert('No hay patrones en la canción');
        }
    });
    
    // Stop song
    stopSongBtn.addEventListener('click', () => {
        songMode.stop();
        playSongBtn.classList.remove('playing');
        playSongBtn.disabled = false;
        updateSongTimeline();
    });
    
    // Add current pattern
    document.getElementById('addCurrentPattern').addEventListener('click', () => {
        showPatternNameDialog('current');
    });
    
    // Add from presets
    document.getElementById('addFromPresets').addEventListener('click', () => {
        pendingPresetAdd = true;
        alert('Select a preset from the Preset Library above to add it to the song');
    });
    
    // Pattern name dialog
    const dialog = document.getElementById('patternNameDialog');
    const confirmBtn = document.getElementById('confirmAddPattern');
    const cancelBtn = document.getElementById('cancelAddPattern');
    const nameInput = document.getElementById('patternNameInput');
    const loopsInput = document.getElementById('patternLoopsInput');
    
    confirmBtn.addEventListener('click', () => {
        const name = nameInput.value.trim() || 'Pattern';
        const loops = parseInt(loopsInput.value);
        
        if (dialog.dataset.mode === 'current') {
            songMode.addCurrentPattern(name, loops);
        }
        
        dialog.classList.add('hidden');
        nameInput.value = '';
        loopsInput.value = 1;
        updateSongTimeline();
    });
    
    cancelBtn.addEventListener('click', () => {
        dialog.classList.add('hidden');
        nameInput.value = '';
        loopsInput.value = 1;
    });
    
    // Song management
    document.getElementById('clearSong').addEventListener('click', () => {
        if (confirm('¿Estás seguro de que quieres limpiar la canción?')) {
            songMode.clearSong();
            updateSongTimeline();
        }
    });
    
    document.getElementById('saveSong').addEventListener('click', () => {
        const name = document.getElementById('songNameInput').value.trim();
        if (!name) {
            alert('Por favor ingresa un nombre para la canción');
            return;
        }
        
        const result = songMode.saveSong(name);
        alert(result.message);
        
        if (result.success) {
            updateSavedSongsList();
            document.getElementById('songNameInput').value = '';
        }
    });
    
    document.getElementById('loadSong').addEventListener('click', () => {
        const name = document.getElementById('savedSongsSelect').value;
        if (!name) {
            alert('Por favor selecciona una canción');
            return;
        }
        
        const result = songMode.loadSong(name);
        alert(result.message);
        
        if (result.success) {
            updateSongTimeline();
        }
    });
    
    document.getElementById('deleteSong').addEventListener('click', () => {
        const name = document.getElementById('savedSongsSelect').value;
        if (!name) {
            alert('Por favor selecciona una canción');
            return;
        }
        
        if (confirm(`¿Estás seguro de que quieres eliminar "${name}"?`)) {
            const result = songMode.deleteSong(name);
            alert(result.message);
            
            if (result.success) {
                updateSavedSongsList();
            }
        }
    });
    
    document.getElementById('exportSong').addEventListener('click', () => {
        const json = songMode.exportSongAsJSON();
        const blob = new Blob([json], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'tr08-song.json';
        a.click();
        URL.revokeObjectURL(url);
    });
    
    document.getElementById('importSong').addEventListener('click', () => {
        document.getElementById('importSongFile').click();
    });
    
    document.getElementById('importSongFile').addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;
        
        const reader = new FileReader();
        reader.onload = (event) => {
            const result = songMode.importSongFromJSON(event.target.result);
            alert(result.message);
            
            if (result.success) {
                updateSongTimeline();
            }
        };
        reader.readAsText(file);
        e.target.value = '';
    });
    
    // Pattern events
    songMode.onPatternEvent((event, data) => {
        if (event === 'pattern_start' || event === 'pattern_loop') {
            highlightCurrentPatternInTimeline(data.index);
            updateCurrentPatternInfo(data);
        } else if (event === 'sound_preset') {
            applySoundPreset(data);
        } else if (event === 'song_complete') {
            document.getElementById('playSong').classList.remove('playing');
            document.getElementById('playSong').disabled = false;
            updateSongTimeline();
        }
    });
    
    // Inicializar lista de canciones guardadas
    updateSavedSongsList();
}

/**
 * Configura los controles MIDI
 */
function setupMIDIControls() {
    // Toggle MIDI panel
    const toggleBtn = document.getElementById('toggleMIDIPanel');
    const midiPanel = document.getElementById('midiPanel');
    
    toggleBtn.addEventListener('click', () => {
        midiPanel.classList.toggle('hidden');
        toggleBtn.textContent = midiPanel.classList.contains('hidden')
            ? 'Show MIDI Settings'
            : 'Hide MIDI Settings';
    });
    
    // MIDI Input/Output selection
    const inputSelect = document.getElementById('midiInputSelect');
    const outputSelect = document.getElementById('midiOutputSelect');
    
    inputSelect.addEventListener('change', (e) => {
        if (e.target.value) {
            midiController.connectInput(e.target.value);
        }
    });
    
    outputSelect.addEventListener('change', (e) => {
        if (e.target.value) {
            midiController.connectOutput(e.target.value);
        }
    });
    
    // Refresh devices button
    document.getElementById('refreshMIDIDevices').addEventListener('click', () => {
        midiController.scanDevices();
    });
    
    // MIDI Clock sync
    document.getElementById('midiClockEnable').addEventListener('change', (e) => {
        midiController.toggleClockSync(e.target.checked);
    });
    
    // MIDI Learn buttons
    const learnButtons = document.querySelectorAll('.midi-learn-btn');
    learnButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const instrument = btn.dataset.learn;
            midiController.startMIDILearn(instrument);
            
            // Visual feedback
            learnButtons.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            // Stop learn after 10 seconds
            setTimeout(() => {
                btn.classList.remove('active');
                midiController.stopMIDILearn();
            }, 10000);
        });
    });
    
    // MIDI Output enable
    const midiOutputEnable = document.getElementById('midiOutputEnable');
    midiOutputEnable.addEventListener('change', (e) => {
        if (e.target.checked) {
            // Hook into sequencer to send MIDI
            sequencer.onStepPlay((instrument) => {
                midiController.sendNoteOut(instrument);
            });
        } else {
            // Remove hook
            sequencer.onStepPlay(null);
        }
    });
    
    // Export/Import MIDI mapping
    document.getElementById('exportMIDIMapping').addEventListener('click', () => {
        midiController.exportMapping();
    });
    
    document.getElementById('importMIDIMapping').addEventListener('click', () => {
        document.getElementById('importMIDIMappingFile').click();
    });
    
    document.getElementById('importMIDIMappingFile').addEventListener('change', async (e) => {
        const file = e.target.files[0];
        if (file) {
            await midiController.importMapping(file);
        }
        e.target.value = '';
    });
    
    // Initialize mapping display
    if (midiController.isAvailable()) {
        midiController.updateMappingDisplay();
    }
}

/**
 * Muestra el diálogo para nombrar patrón
 */
function showPatternNameDialog(mode) {
    const dialog = document.getElementById('patternNameDialog');
    dialog.dataset.mode = mode;
    dialog.classList.remove('hidden');
    document.getElementById('patternNameInput').focus();
}

/**
 * Actualiza la timeline de la canción
 */
function updateSongTimeline() {
    const timeline = document.getElementById('songTimeline');
    const patterns = songMode.getSongPatterns();
    
    if (patterns.length === 0) {
        timeline.innerHTML = `
            <div class="empty-timeline">
                <p>No patterns added yet</p>
                <p class="hint">Add patterns using the buttons above</p>
            </div>
        `;
    } else {
        timeline.innerHTML = '';
        
        patterns.forEach((pattern, index) => {
            const patternCard = document.createElement('div');
            patternCard.className = 'timeline-pattern';
            patternCard.dataset.index = index;
            
            patternCard.innerHTML = `
                <div class="timeline-pattern-header">
                    <span class="pattern-number">#${index + 1}</span>
                    <span class="pattern-name">${pattern.name}</span>
                    <span class="pattern-bpm">${pattern.bpm} BPM</span>
                </div>
                <div class="timeline-pattern-body">
                    <span class="pattern-loops">🔁 ${pattern.loops}x</span>
                    <div class="pattern-actions">
                        <button class="pattern-action-btn move-up" data-index="${index}" ${index === 0 ? 'disabled' : ''}>↑</button>
                        <button class="pattern-action-btn move-down" data-index="${index}" ${index === patterns.length - 1 ? 'disabled' : ''}>↓</button>
                        <button class="pattern-action-btn edit-loops" data-index="${index}">✎</button>
                        <button class="pattern-action-btn remove" data-index="${index}">🗑</button>
                    </div>
                </div>
            `;
            
            timeline.appendChild(patternCard);
        });
        
        // Agregar event listeners
        document.querySelectorAll('.move-up').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                songMode.movePattern(index, index - 1);
                updateSongTimeline();
            });
        });
        
        document.querySelectorAll('.move-down').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                songMode.movePattern(index, index + 1);
                updateSongTimeline();
            });
        });
        
        document.querySelectorAll('.edit-loops').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                const loops = prompt('Enter number of loops (1-16):', patterns[index].loops);
                if (loops) {
                    songMode.updatePatternLoops(index, parseInt(loops));
                    updateSongTimeline();
                }
            });
        });
        
        document.querySelectorAll('.remove').forEach(btn => {
            btn.addEventListener('click', () => {
                const index = parseInt(btn.dataset.index);
                if (confirm('Remove this pattern from the song?')) {
                    songMode.removePattern(index);
                    updateSongTimeline();
                }
            });
        });
    }
    
    // Actualizar info de la canción
    document.getElementById('songTotalPatterns').textContent = `${patterns.length} patterns`;
    document.getElementById('songTotalLoops').textContent = `${songMode.getTotalLoops()} loops`;
    
    const duration = songMode.getEstimatedDuration();
    const minutes = Math.floor(duration / 60);
    const seconds = Math.floor(duration % 60);
    document.getElementById('songDuration').textContent = `${minutes}:${seconds.toString().padStart(2, '0')}`;
}

/**
 * Resalta el patrón actual en la timeline
 */
function highlightCurrentPatternInTimeline(index) {
    document.querySelectorAll('.timeline-pattern').forEach(card => {
        card.classList.remove('playing');
    });
    
    const currentCard = document.querySelector(`.timeline-pattern[data-index="${index}"]`);
    if (currentCard) {
        currentCard.classList.add('playing');
        currentCard.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

/**
 * Actualiza información del patrón actual
 */
function updateCurrentPatternInfo(data) {
    // Se podría agregar un indicador visual adicional aquí
    console.log(`Playing: ${data.name} - Loop ${data.loop}/${data.totalLoops}`);
}

/**
 * Actualiza la lista de canciones guardadas
 */
function updateSavedSongsList() {
    const select = document.getElementById('savedSongsSelect');
    const songs = songMode.getSavedSongNames();
    
    select.innerHTML = '<option value="">Select saved song...</option>';
    
    songs.forEach(name => {
        const option = document.createElement('option');
        option.value = name;
        option.textContent = name;
        select.appendChild(option);
    });
}

/**
 * Modificar loadPresetToSequencer para soportar agregar a song
 */
const originalLoadPresetToSequencer = loadPresetToSequencer;
loadPresetToSequencer = function(genre, presetName) {
    if (pendingPresetAdd) {
        // Agregar preset a la canción
        pendingPresetAdd = false;
        showPatternNameDialogForPreset(genre, presetName);
    } else {
        // Comportamiento original
        originalLoadPresetToSequencer(genre, presetName);
    }
};

/**
 * Muestra diálogo para agregar preset a canción
 */
function showPatternNameDialogForPreset(genre, presetName) {
    const dialog = document.getElementById('patternNameDialog');
    const nameInput = document.getElementById('patternNameInput');
    const loopsInput = document.getElementById('patternLoopsInput');
    
    nameInput.value = `${genre} - ${presetName}`;
    dialog.dataset.mode = 'preset';
    dialog.dataset.genre = genre;
    dialog.dataset.preset = presetName;
    
    // Reconfigurar botón confirm
    const confirmBtn = document.getElementById('confirmAddPattern');
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);
    
    newConfirmBtn.addEventListener('click', () => {
        const name = nameInput.value.trim();
        const loops = parseInt(loopsInput.value);
        
        songMode.addPresetPattern(genre, presetName, loops);
        
        dialog.classList.add('hidden');
        nameInput.value = '';
        loopsInput.value = 1;
        updateSongTimeline();
        
        showPresetLoadedMessage(`Added to song: ${name}`, genre);
    });
    
    dialog.classList.remove('hidden');
    nameInput.focus();
}

/**
 * Configura los controles de efectos
 */
function setupEffectsControls() {
    const toggleBtn = document.getElementById('toggleEffects');
    const effectsPanel = document.getElementById('effectsPanel');
    const effectsTabs = document.querySelectorAll('.effects-tab');
    const effectsProcessor = audioEngine.getEffectsProcessor();
    
    if (!effectsProcessor) {
        console.error('Effects processor no disponible');
        return;
    }
    
    // Toggle effects panel visibility
    toggleBtn.addEventListener('click', () => {
        effectsPanel.classList.toggle('hidden');
        toggleBtn.textContent = effectsPanel.classList.contains('hidden')
            ? 'Show Effects'
            : 'Hide Effects';
    });
    
    // Instrument tabs para seleccionar qué instrumento editar
    effectsTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            // Actualizar tabs activos
            effectsTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
            
            // Cambiar instrumento actual
            currentEffectsInstrument = tab.dataset.instrument;
            
            // Cargar parámetros del instrumento seleccionado
            loadEffectsForInstrument(currentEffectsInstrument);
        });
    });
    
    // Effect sliders
    const effectSliders = document.querySelectorAll('.effect-slider');
    effectSliders.forEach(slider => {
        const effect = slider.dataset.effect;
        const param = slider.dataset.param;
        
        slider.addEventListener('input', (e) => {
            const value = parseFloat(e.target.value);
            updateEffectParameter(effect, param, value);
            updateEffectValueDisplay(slider, value, param);
        });
    });
    
    // Effect selects (tipo de efecto)
    const effectSelects = document.querySelectorAll('.effect-select');
    effectSelects.forEach(select => {
        const effect = select.dataset.effect;
        const param = select.dataset.param;
        
        select.addEventListener('change', (e) => {
            const value = e.target.value;
            updateEffectParameter(effect, param, value);
        });
    });
    
    // Bypass toggles
    const bypassToggles = document.querySelectorAll('.effect-bypass-toggle');
    bypassToggles.forEach(toggle => {
        const effect = toggle.dataset.effect;
        
        toggle.addEventListener('change', (e) => {
            const bypass = !e.target.checked; // Checked = ON, así que bypass = false
            updateEffectParameter(effect, 'bypass', bypass);
            
            // Actualizar clase del módulo para feedback visual
            const module = toggle.closest('.effect-module');
            if (e.target.checked) {
                module.classList.add('active');
            } else {
                module.classList.remove('active');
            }
        });
    });
    
    // Effects presets
    const presetButtons = document.querySelectorAll('.effects-preset-btn');
    presetButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const preset = btn.dataset.preset;
            applyEffectsPreset(preset);
            
            // Feedback visual
            btn.classList.add('active');
            setTimeout(() => btn.classList.remove('active'), 300);
        });
    });
    
    // Cargar efectos del instrumento inicial (kick)
    loadEffectsForInstrument(currentEffectsInstrument);
}

/**
 * Actualiza un parámetro de efecto
 */
function updateEffectParameter(effect, param, value) {
    const effectsProcessor = audioEngine.getEffectsProcessor();
    if (!effectsProcessor) return;
    
    effectsProcessor.updateEffectParam(currentEffectsInstrument, effect, param, value);
}

/**
 * Carga los parámetros de efectos para el instrumento seleccionado
 */
function loadEffectsForInstrument(instrument) {
    const effectsProcessor = audioEngine.getEffectsProcessor();
    if (!effectsProcessor) return;
    
    const chain = effectsProcessor.getChain(instrument);
    if (!chain) return;
    
    const params = chain.params;
    
    // Actualizar todos los controles con los valores actuales
    
    // REVERB
    updateSliderValue('reverb', 'mix', params.reverb.mix);
    updateSliderValue('reverb', 'roomSize', params.reverb.roomSize);
    updateSliderValue('reverb', 'decayTime', params.reverb.decayTime);
    updateSelectValue('reverb', 'type', params.reverb.type);
    updateBypassToggle('reverb', params.reverb.bypass);
    
    // DELAY
    updateSliderValue('delay', 'mix', params.delay.mix);
    updateSliderValue('delay', 'time', params.delay.time);
    updateSliderValue('delay', 'feedback', params.delay.feedback);
    updateBypassToggle('delay', params.delay.bypass);
    
    // DISTORTION
    updateSliderValue('distortion', 'mix', params.distortion.mix);
    updateSliderValue('distortion', 'drive', params.distortion.drive);
    updateSelectValue('distortion', 'type', params.distortion.type);
    updateBypassToggle('distortion', params.distortion.bypass);
    
    // SATURATION
    updateSliderValue('saturation', 'amount', params.saturation.amount);
    updateSliderValue('saturation', 'warmth', params.saturation.warmth);
    updateSelectValue('saturation', 'type', params.saturation.type);
    updateBypassToggle('saturation', params.saturation.bypass);
}

/**
 * Actualiza el valor de un slider en la UI
 */
function updateSliderValue(effect, param, value) {
    const slider = document.querySelector(`.effect-slider[data-effect="${effect}"][data-param="${param}"]`);
    if (slider) {
        slider.value = value;
        updateEffectValueDisplay(slider, value, param);
    }
}

/**
 * Actualiza el valor de un select en la UI
 */
function updateSelectValue(effect, param, value) {
    const select = document.querySelector(`.effect-select[data-effect="${effect}"][data-param="${param}"]`);
    if (select) {
        select.value = value;
    }
}

/**
 * Actualiza el estado de un toggle bypass
 */
function updateBypassToggle(effect, bypass) {
    const toggle = document.querySelector(`.effect-bypass-toggle[data-effect="${effect}"]`);
    if (toggle) {
        toggle.checked = !bypass; // Checked = ON, bypass = false
        
        const module = toggle.closest('.effect-module');
        if (!bypass) {
            module.classList.add('active');
        } else {
            module.classList.remove('active');
        }
    }
}

/**
 * Actualiza el display del valor del efecto
 */
function updateEffectValueDisplay(slider, value, param) {
    const valueSpan = slider.nextElementSibling;
    if (!valueSpan) return;
    
    let displayValue = '';
    
    switch (param) {
        case 'mix':
        case 'feedback':
        case 'drive':
        case 'roomSize':
        case 'amount':
        case 'warmth':
            displayValue = Math.round(value * 100) + '%';
            break;
        case 'time':
            displayValue = Math.round(value * 1000) + 'ms';
            break;
        case 'decayTime':
            displayValue = value.toFixed(1) + 's';
            break;
        default:
            displayValue = value.toFixed(2);
    }
    
    valueSpan.textContent = displayValue;
}

/**
 * Aplica un preset de efectos
 */
function applyEffectsPreset(presetName) {
    const presets = {
        clean: {
            reverb: { mix: 0, bypass: true },
            delay: { mix: 0, bypass: true },
            distortion: { mix: 0, bypass: true },
            saturation: { amount: 0.2, warmth: 0.3, bypass: true }
        },
        roomAmbience: {
            reverb: { mix: 0.3, roomSize: 0.4, decayTime: 1.5, type: 'room', bypass: false },
            delay: { mix: 0, bypass: true },
            distortion: { mix: 0, bypass: true },
            saturation: { amount: 0.2, warmth: 0.4, type: 'tape', bypass: false }
        },
        echoDelay: {
            reverb: { mix: 0.1, roomSize: 0.3, decayTime: 1, type: 'plate', bypass: false },
            delay: { time: 0.375, feedback: 0.5, mix: 0.4, bypass: false },
            distortion: { mix: 0, bypass: true },
            saturation: { amount: 0.3, warmth: 0.5, type: 'tape', bypass: false }
        },
        heavyDistortion: {
            reverb: { mix: 0.15, roomSize: 0.3, decayTime: 0.8, type: 'room', bypass: false },
            delay: { mix: 0, bypass: true },
            distortion: { drive: 0.8, type: 'fuzz', mix: 0.7, bypass: false },
            saturation: { amount: 0.6, warmth: 0.6, type: 'tube', bypass: false }
        },
        vintageTape: {
            reverb: { mix: 0.2, roomSize: 0.4, decayTime: 1.2, type: 'room', bypass: false },
            delay: { time: 0.125, feedback: 0.3, mix: 0.15, bypass: false },
            distortion: { drive: 0.3, type: 'soft', mix: 0.2, bypass: false },
            saturation: { amount: 0.7, warmth: 0.8, type: 'tape', bypass: false }
        },
        dubEchoes: {
            reverb: { mix: 0.4, roomSize: 0.7, decayTime: 3, type: 'hall', bypass: false },
            delay: { time: 0.5, feedback: 0.7, mix: 0.6, bypass: false },
            distortion: { mix: 0, bypass: true },
            saturation: { amount: 0.4, warmth: 0.5, type: 'tape', bypass: false }
        }
    };
    
    const preset = presets[presetName];
    if (!preset) return;
    
    const effectsProcessor = audioEngine.getEffectsProcessor();
    if (!effectsProcessor) return;
    
    // Aplicar preset a todos los parámetros
    for (const effect in preset) {
        const effectParams = preset[effect];
        for (const param in effectParams) {
            effectsProcessor.updateEffectParam(currentEffectsInstrument, effect, param, effectParams[param]);
        }
    }
    
    // Recargar UI
    loadEffectsForInstrument(currentEffectsInstrument);
    
    // Notificación
    showEffectPresetNotification(presetName);
}

/**
 * Muestra notificación de preset aplicado
 */
function showEffectPresetNotification(presetName) {
    const notification = document.createElement('div');
    notification.className = 'preset-notification';
    notification.innerHTML = `
        <span class="notification-icon">🎛️</span>
        <span class="notification-text">Effect Preset: <strong>${presetName}</strong> applied to ${currentEffectsInstrument.toUpperCase()}</span>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 10);
    
    setTimeout(() => {
        notification.classList.remove('show');
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Manejar cambio de visibilidad de la pestaña para pausar/reanudar visualización
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        visualizer.stop();
    } else {
        visualizer.start();
    }
});
