/**
 * Song Mode Module
 * Sistema para encadenar múltiples patrones y crear canciones completas
 */

class SongMode {
    constructor(sequencer, presetLibrary) {
        this.sequencer = sequencer;
        this.presetLibrary = presetLibrary;
        this.songPatterns = []; // Array de objetos { name, pattern, bpm, soundPreset, loops }
        this.currentPatternIndex = 0;
        this.isPlaying = false;
        this.loopCounter = 0;
        this.patternCompleteCallback = null;
        
        // Estado del patrón actual
        this.savedCurrentPattern = null;
        this.savedCurrentBPM = null;
    }
    
    /**
     * Agrega un patrón a la canción
     */
    addPattern(name, pattern, bpm, soundPreset = null, loops = 1) {
        const patternData = {
            id: Date.now() + Math.random(), // ID único
            name: name,
            pattern: JSON.parse(JSON.stringify(pattern)), // Deep copy
            bpm: bpm,
            soundPreset: soundPreset ? JSON.parse(JSON.stringify(soundPreset)) : null,
            loops: loops
        };
        
        this.songPatterns.push(patternData);
        return patternData.id;
    }
    
    /**
     * Agrega el patrón actual del secuenciador a la canción
     */
    addCurrentPattern(name, loops = 1) {
        const pattern = JSON.parse(JSON.stringify(this.sequencer.pattern));
        const bpm = this.sequencer.bpm;
        
        return this.addPattern(name, pattern, bpm, null, loops);
    }
    
    /**
     * Agrega un preset desde la biblioteca
     */
    addPresetPattern(genre, presetName, loops = 1) {
        const preset = this.presetLibrary.getPreset(genre, presetName);
        
        if (!preset) {
            return null;
        }
        
        const convertedPattern = this.presetLibrary.convertPatternToBooleans(preset.pattern);
        const name = `${genre} - ${preset.name}`;
        
        return this.addPattern(name, convertedPattern, preset.bpm, preset.soundPreset, loops);
    }
    
    /**
     * Elimina un patrón de la canción
     */
    removePattern(index) {
        if (index >= 0 && index < this.songPatterns.length) {
            this.songPatterns.splice(index, 1);
            
            // Ajustar índice actual si es necesario
            if (this.currentPatternIndex >= this.songPatterns.length && this.songPatterns.length > 0) {
                this.currentPatternIndex = this.songPatterns.length - 1;
            }
        }
    }
    
    /**
     * Mueve un patrón en la lista
     */
    movePattern(fromIndex, toIndex) {
        if (fromIndex >= 0 && fromIndex < this.songPatterns.length &&
            toIndex >= 0 && toIndex < this.songPatterns.length) {
            
            const pattern = this.songPatterns.splice(fromIndex, 1)[0];
            this.songPatterns.splice(toIndex, 0, pattern);
            
            // Ajustar índice actual
            if (this.currentPatternIndex === fromIndex) {
                this.currentPatternIndex = toIndex;
            } else if (fromIndex < this.currentPatternIndex && toIndex >= this.currentPatternIndex) {
                this.currentPatternIndex--;
            } else if (fromIndex > this.currentPatternIndex && toIndex <= this.currentPatternIndex) {
                this.currentPatternIndex++;
            }
        }
    }
    
    /**
     * Actualiza el número de loops de un patrón
     */
    updatePatternLoops(index, loops) {
        if (index >= 0 && index < this.songPatterns.length) {
            this.songPatterns[index].loops = Math.max(1, loops);
        }
    }
    
    /**
     * Limpia todos los patrones de la canción
     */
    clearSong() {
        this.songPatterns = [];
        this.currentPatternIndex = 0;
        this.loopCounter = 0;
    }
    
    /**
     * Obtiene todos los patrones de la canción
     */
    getSongPatterns() {
        return this.songPatterns;
    }
    
    /**
     * Obtiene la duración total de la canción en loops de 16 pasos
     */
    getTotalLoops() {
        return this.songPatterns.reduce((total, pattern) => total + pattern.loops, 0);
    }
    
    /**
     * Obtiene la duración estimada de la canción en segundos
     */
    getEstimatedDuration() {
        let totalSeconds = 0;
        
        this.songPatterns.forEach(pattern => {
            const loopDuration = (60 / pattern.bpm) * 4; // 16 pasos = 1 compás = 4 beats
            totalSeconds += loopDuration * pattern.loops;
        });
        
        return totalSeconds;
    }
    
    /**
     * Inicia la reproducción de la canción
     */
    async play() {
        if (this.songPatterns.length === 0) {
            return false;
        }
        
        // Guardar estado actual del secuenciador
        this.savedCurrentPattern = JSON.parse(JSON.stringify(this.sequencer.pattern));
        this.savedCurrentBPM = this.sequencer.bpm;
        
        // Detener secuenciador si está corriendo
        if (this.sequencer.isPlaying) {
            this.sequencer.stop();
        }
        
        this.isPlaying = true;
        this.currentPatternIndex = 0;
        this.loopCounter = 0;
        
        // Cargar y reproducir primer patrón
        await this.loadAndPlayPattern(0);
        
        return true;
    }
    
    /**
     * Detiene la reproducción de la canción
     */
    stop() {
        this.isPlaying = false;
        this.sequencer.stop();
        
        // Restaurar patrón original si existe
        if (this.savedCurrentPattern) {
            this.sequencer.pattern = this.savedCurrentPattern;
            this.sequencer.setBPM(this.savedCurrentBPM);
            this.savedCurrentPattern = null;
            this.savedCurrentBPM = null;
        }
    }
    
    /**
     * Pausa la reproducción
     */
    pause() {
        this.isPlaying = false;
        this.sequencer.stop();
    }
    
    /**
     * Resume la reproducción
     */
    resume() {
        if (this.songPatterns.length > 0) {
            this.isPlaying = true;
            this.sequencer.play();
        }
    }
    
    /**
     * Carga y reproduce un patrón específico
     */
    async loadAndPlayPattern(index) {
        if (index >= this.songPatterns.length) {
            // Fin de la canción
            this.stop();
            if (this.patternCompleteCallback) {
                this.patternCompleteCallback('song_complete', null);
            }
            return;
        }
        
        const patternData = this.songPatterns[index];
        
        // Cargar patrón en el secuenciador
        this.sequencer.pattern = JSON.parse(JSON.stringify(patternData.pattern));
        this.sequencer.setBPM(patternData.bpm);
        
        // Aplicar preset de sonido si existe
        if (patternData.soundPreset && this.patternCompleteCallback) {
            this.patternCompleteCallback('sound_preset', patternData.soundPreset);
        }
        
        // Configurar callback para cuando termine el loop
        this.setupPatternCompleteListener(index);
        
        // Iniciar reproducción
        if (!this.sequencer.isPlaying) {
            this.sequencer.play();
        }
        
        // Notificar inicio de patrón
        if (this.patternCompleteCallback) {
            this.patternCompleteCallback('pattern_start', {
                index: index,
                name: patternData.name,
                loop: this.loopCounter + 1,
                totalLoops: patternData.loops
            });
        }
    }
    
    /**
     * Configura el listener para detectar cuando termina un loop
     */
    setupPatternCompleteListener(patternIndex) {
        const patternData = this.songPatterns[patternIndex];
        const loopDuration = (60 / patternData.bpm) * 4 * 1000; // En milisegundos
        
        // Usar timeout para detectar fin de loop
        setTimeout(() => {
            if (!this.isPlaying) return;
            
            this.loopCounter++;
            
            // Verificar si necesitamos más loops de este patrón
            if (this.loopCounter < patternData.loops) {
                // Seguir con el mismo patrón
                this.setupPatternCompleteListener(patternIndex);
                
                // Notificar inicio de nuevo loop
                if (this.patternCompleteCallback) {
                    this.patternCompleteCallback('pattern_loop', {
                        index: patternIndex,
                        name: patternData.name,
                        loop: this.loopCounter + 1,
                        totalLoops: patternData.loops
                    });
                }
            } else {
                // Pasar al siguiente patrón
                this.loopCounter = 0;
                this.currentPatternIndex++;
                
                if (this.patternCompleteCallback) {
                    this.patternCompleteCallback('pattern_complete', {
                        index: patternIndex,
                        name: patternData.name
                    });
                }
                
                this.loadAndPlayPattern(this.currentPatternIndex);
            }
        }, loopDuration);
    }
    
    /**
     * Establece callback para eventos de patrones
     */
    onPatternEvent(callback) {
        this.patternCompleteCallback = callback;
    }
    
    /**
     * Guarda la canción en localStorage
     */
    saveSong(name) {
        try {
            const songs = this.loadSongsFromStorage();
            
            songs[name] = {
                patterns: this.songPatterns,
                timestamp: Date.now()
            };
            
            localStorage.setItem('tr08_songs', JSON.stringify(songs));
            return { success: true, message: `Canción "${name}" guardada` };
        } catch (e) {
            console.error('Error al guardar canción:', e);
            return { success: false, message: 'Error al guardar canción' };
        }
    }
    
    /**
     * Carga una canción desde localStorage
     */
    loadSong(name) {
        try {
            const songs = this.loadSongsFromStorage();
            
            if (!songs[name]) {
                return { success: false, message: 'Canción no encontrada' };
            }
            
            this.songPatterns = JSON.parse(JSON.stringify(songs[name].patterns));
            this.currentPatternIndex = 0;
            this.loopCounter = 0;
            
            return { success: true, message: `Canción "${name}" cargada` };
        } catch (e) {
            console.error('Error al cargar canción:', e);
            return { success: false, message: 'Error al cargar canción' };
        }
    }
    
    /**
     * Elimina una canción guardada
     */
    deleteSong(name) {
        try {
            const songs = this.loadSongsFromStorage();
            
            if (!songs[name]) {
                return { success: false, message: 'Canción no encontrada' };
            }
            
            delete songs[name];
            localStorage.setItem('tr08_songs', JSON.stringify(songs));
            
            return { success: true, message: `Canción "${name}" eliminada` };
        } catch (e) {
            console.error('Error al eliminar canción:', e);
            return { success: false, message: 'Error al eliminar canción' };
        }
    }
    
    /**
     * Obtiene nombres de canciones guardadas
     */
    getSavedSongNames() {
        const songs = this.loadSongsFromStorage();
        return Object.keys(songs);
    }
    
    /**
     * Carga canciones desde localStorage
     */
    loadSongsFromStorage() {
        try {
            const stored = localStorage.getItem('tr08_songs');
            return stored ? JSON.parse(stored) : {};
        } catch (e) {
            console.error('Error al cargar canciones:', e);
            return {};
        }
    }
    
    /**
     * Exporta la canción como JSON
     */
    exportSongAsJSON() {
        const songData = {
            version: '4.0',
            title: 'TR-08 Song',
            timestamp: Date.now(),
            patterns: this.songPatterns,
            totalDuration: this.getEstimatedDuration(),
            totalLoops: this.getTotalLoops()
        };
        
        return JSON.stringify(songData, null, 2);
    }
    
    /**
     * Importa una canción desde JSON
     */
    importSongFromJSON(jsonString) {
        try {
            const songData = JSON.parse(jsonString);
            
            if (!songData.patterns || !Array.isArray(songData.patterns)) {
                return { success: false, message: 'Formato de canción inválido' };
            }
            
            this.songPatterns = songData.patterns;
            this.currentPatternIndex = 0;
            this.loopCounter = 0;
            
            return { success: true, message: 'Canción importada exitosamente' };
        } catch (e) {
            console.error('Error al importar canción:', e);
            return { success: false, message: 'Error al importar canción' };
        }
    }
}
