/**
 * Preset Library Module
 * Biblioteca de patrones y configuraciones de sonido organizados por género musical
 */

class PresetLibrary {
    constructor() {
        this.presets = this.initializePresets();
        this.genres = Object.keys(this.presets);
    }
    
    /**
     * Inicializa la biblioteca de presets organizados por género
     */
    initializePresets() {
        return {
            "House": {
                description: "Classic 4/4 house grooves",
                patterns: [
                    {
                        name: "Basic House",
                        bpm: 128,
                        pattern: {
                            kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 60, decay: 0.5, tone: 0.4, character: 0.5 },
                            snare: { pitch: 200, decay: 0.2, snap: 0.6, character: 0.5 },
                            hihat: { pitch: 6000, decay: 0.05, color: 0.6, character: 0.5 },
                            clap: { pitch: 1000, decay: 0.15, density: 0.5, character: 0.5 },
                            tom: { pitch: 150, decay: 0.4, tone: 0.5, character: 0.5 },
                            cymbal: { pitch: 8000, decay: 1.5, metallic: 0.7, character: 0.5 }
                        }
                    },
                    {
                        name: "House Groove",
                        bpm: 126,
                        pattern: {
                            kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
                            clap: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,1, 0,0,0,0],
                            cymbal: [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 55, decay: 0.6, tone: 0.3, character: 0.5 },
                            snare: { pitch: 190, decay: 0.22, snap: 0.65, character: 0.6 },
                            hihat: { pitch: 6500, decay: 0.04, color: 0.7, character: 0.7 },
                            clap: { pitch: 1100, decay: 0.16, density: 0.6, character: 0.5 },
                            tom: { pitch: 140, decay: 0.45, tone: 0.45, character: 0.5 },
                            cymbal: { pitch: 8200, decay: 1.6, metallic: 0.75, character: 0.6 }
                        }
                    },
                    {
                        name: "Deep House",
                        bpm: 122,
                        pattern: {
                            kick: [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [0,1,0,1, 0,1,0,1, 0,1,0,1, 0,1,0,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 50, decay: 0.7, tone: 0.2, character: 0.3 },
                            snare: { pitch: 180, decay: 0.25, snap: 0.5, character: 0.3 },
                            hihat: { pitch: 5500, decay: 0.06, color: 0.4, character: 0.4 },
                            clap: { pitch: 950, decay: 0.18, density: 0.4, character: 0.4 },
                            tom: { pitch: 130, decay: 0.5, tone: 0.4, character: 0.6 },
                            cymbal: { pitch: 7800, decay: 1.8, metallic: 0.65, character: 0.4 }
                        }
                    }
                ]
            },
            
            "Techno": {
                description: "Hard techno and industrial beats",
                patterns: [
                    {
                        name: "Basic Techno",
                        bpm: 135,
                        pattern: {
                            kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 65, decay: 0.4, tone: 0.6, character: 0.6 },
                            snare: { pitch: 220, decay: 0.18, snap: 0.75, character: 0.7 },
                            hihat: { pitch: 7000, decay: 0.03, color: 0.8, character: 0.2 },
                            clap: { pitch: 1200, decay: 0.14, density: 0.7, character: 0.3 },
                            tom: { pitch: 160, decay: 0.38, tone: 0.6, character: 0.4 },
                            cymbal: { pitch: 8500, decay: 1.3, metallic: 0.8, character: 0.6 }
                        }
                    },
                    {
                        name: "Hard Techno",
                        bpm: 140,
                        pattern: {
                            kick: [1,0,0,1, 0,0,1,0, 1,0,0,1, 0,0,1,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                            clap: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            tom: [0,0,0,0, 0,0,0,1, 0,0,0,0, 0,0,0,1],
                            cymbal: [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 70, decay: 0.35, tone: 0.7, character: 0.8 },
                            snare: { pitch: 250, decay: 0.15, snap: 0.8, character: 0.8 },
                            hihat: { pitch: 7500, decay: 0.025, color: 0.85, character: 0.15 },
                            clap: { pitch: 1300, decay: 0.13, density: 0.75, character: 0.2 },
                            tom: { pitch: 170, decay: 0.35, tone: 0.65, character: 0.3 },
                            cymbal: { pitch: 9000, decay: 1.2, metallic: 0.85, character: 0.7 }
                        }
                    },
                    {
                        name: "Industrial",
                        bpm: 145,
                        pattern: {
                            kick: [1,0,0,0, 1,0,1,0, 1,0,0,0, 1,0,1,0],
                            snare: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                            hihat: [1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,0,1],
                            clap: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,1],
                            tom: [0,0,0,0, 0,0,0,0, 0,1,0,0, 0,0,0,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,0]
                        },
                        soundPreset: {
                            kick: { pitch: 75, decay: 0.3, tone: 0.8, character: 0.9 },
                            snare: { pitch: 270, decay: 0.12, snap: 0.9, character: 0.9 },
                            hihat: { pitch: 8000, decay: 0.02, color: 0.9, character: 0.1 },
                            clap: { pitch: 1400, decay: 0.12, density: 0.8, character: 0.2 },
                            tom: { pitch: 180, decay: 0.32, tone: 0.7, character: 0.3 },
                            cymbal: { pitch: 9500, decay: 1.1, metallic: 0.9, character: 0.8 }
                        }
                    }
                ]
            },
            
            "Hip-Hop": {
                description: "Classic hip-hop and trap beats",
                patterns: [
                    {
                        name: "Boom Bap",
                        bpm: 90,
                        pattern: {
                            kick: [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 45, decay: 0.8, tone: 0.3, character: 0.6 },
                            snare: { pitch: 180, decay: 0.25, snap: 0.6, character: 0.7 },
                            hihat: { pitch: 6200, decay: 0.04, color: 0.55, character: 0.3 },
                            clap: { pitch: 1050, decay: 0.16, density: 0.55, character: 0.5 },
                            tom: { pitch: 135, decay: 0.48, tone: 0.45, character: 0.7 },
                            cymbal: { pitch: 8100, decay: 1.6, metallic: 0.7, character: 0.4 }
                        }
                    },
                    {
                        name: "Trap",
                        bpm: 140,
                        pattern: {
                            kick: [1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,1,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,1, 0,1,1,0, 1,0,1,1, 0,1,1,0],
                            clap: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 40, decay: 0.6, tone: 0.4, character: 0.7 },
                            snare: { pitch: 210, decay: 0.19, snap: 0.7, character: 0.8 },
                            hihat: { pitch: 7500, decay: 0.03, color: 0.7, character: 0.7 },
                            clap: { pitch: 1150, decay: 0.14, density: 0.65, character: 0.5 },
                            tom: { pitch: 145, decay: 0.42, tone: 0.5, character: 0.5 },
                            cymbal: { pitch: 8400, decay: 1.4, metallic: 0.75, character: 0.6 }
                        }
                    },
                    {
                        name: "Lo-Fi Hip-Hop",
                        bpm: 85,
                        pattern: {
                            kick: [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [0,1,0,1, 0,1,0,1, 0,1,0,1, 0,1,0,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,1],
                            cymbal: [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 42, decay: 0.7, tone: 0.2, character: 0.4 },
                            snare: { pitch: 160, decay: 0.3, snap: 0.4, character: 0.3 },
                            hihat: { pitch: 5800, decay: 0.05, color: 0.45, character: 0.5 },
                            clap: { pitch: 980, decay: 0.18, density: 0.45, character: 0.6 },
                            tom: { pitch: 125, decay: 0.52, tone: 0.38, character: 0.7 },
                            cymbal: { pitch: 7700, decay: 1.9, metallic: 0.6, character: 0.3 }
                        }
                    }
                ]
            },
            
            "Drum & Bass": {
                description: "Fast breakbeats and jungle rhythms",
                patterns: [
                    {
                        name: "Basic DnB",
                        bpm: 174,
                        pattern: {
                            kick: [1,0,0,0, 0,0,0,0, 0,0,1,0, 0,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 55, decay: 0.4, tone: 0.5, character: 0.6 },
                            snare: { pitch: 220, decay: 0.18, snap: 0.8, character: 0.8 },
                            hihat: { pitch: 7200, decay: 0.028, color: 0.75, character: 0.2 },
                            clap: { pitch: 1250, decay: 0.13, density: 0.7, character: 0.3 },
                            tom: { pitch: 155, decay: 0.36, tone: 0.55, character: 0.4 },
                            cymbal: { pitch: 8700, decay: 1.25, metallic: 0.78, character: 0.6 }
                        }
                    },
                    {
                        name: "Jungle Break",
                        bpm: 170,
                        pattern: {
                            kick: [1,0,0,1, 0,0,1,0, 1,0,0,0, 0,0,1,0],
                            snare: [0,0,1,0, 1,0,0,0, 0,0,1,0, 1,0,0,1],
                            hihat: [1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,0,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,1, 0,0,0,0, 0,0,0,0],
                            cymbal: [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 60, decay: 0.35, tone: 0.6, character: 0.7 },
                            snare: { pitch: 240, decay: 0.15, snap: 0.9, character: 0.9 },
                            hihat: { pitch: 7600, decay: 0.025, color: 0.8, character: 0.15 },
                            clap: { pitch: 1320, decay: 0.12, density: 0.75, character: 0.25 },
                            tom: { pitch: 165, decay: 0.33, tone: 0.6, character: 0.3 },
                            cymbal: { pitch: 9200, decay: 1.15, metallic: 0.82, character: 0.7 }
                        }
                    },
                    {
                        name: "Neurofunk",
                        bpm: 176,
                        pattern: {
                            kick: [1,0,0,0, 0,0,1,0, 1,0,0,0, 0,0,1,0],
                            snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,1, 0,1,1,0, 1,0,1,1, 0,1,1,0],
                            clap: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,1,0,0, 0,0,0,1],
                            cymbal: [0,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 62, decay: 0.32, tone: 0.7, character: 0.8 },
                            snare: { pitch: 260, decay: 0.12, snap: 0.95, character: 0.95 },
                            hihat: { pitch: 8000, decay: 0.022, color: 0.85, character: 0.1 },
                            clap: { pitch: 1380, decay: 0.11, density: 0.8, character: 0.2 },
                            tom: { pitch: 175, decay: 0.3, tone: 0.65, character: 0.3 },
                            cymbal: { pitch: 9800, decay: 1.05, metallic: 0.88, character: 0.8 }
                        }
                    }
                ]
            },
            
            "Funk": {
                description: "Funky grooves and syncopated rhythms",
                patterns: [
                    {
                        name: "Classic Funk",
                        bpm: 108,
                        pattern: {
                            kick: [1,0,0,0, 0,1,0,0, 1,0,0,0, 0,1,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,0,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,1,0, 0,0,0,0, 0,0,0,0],
                            cymbal: [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 48, decay: 0.55, tone: 0.4, character: 0.5 },
                            snare: { pitch: 190, decay: 0.22, snap: 0.65, character: 0.7 },
                            hihat: { pitch: 6300, decay: 0.042, color: 0.58, character: 0.5 },
                            clap: { pitch: 1020, decay: 0.17, density: 0.52, character: 0.5 },
                            tom: { pitch: 138, decay: 0.46, tone: 0.48, character: 0.6 },
                            cymbal: { pitch: 8150, decay: 1.65, metallic: 0.72, character: 0.5 }
                        }
                    },
                    {
                        name: "Funky Drummer",
                        bpm: 102,
                        pattern: {
                            kick: [1,0,0,0, 0,0,1,0, 0,1,0,0, 0,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,1, 1,0,0,0],
                            hihat: [1,0,1,1, 0,1,1,0, 1,0,1,1, 0,1,0,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 46, decay: 0.6, tone: 0.35, character: 0.5 },
                            snare: { pitch: 175, decay: 0.25, snap: 0.6, character: 0.7 },
                            hihat: { pitch: 6100, decay: 0.045, color: 0.55, character: 0.5 },
                            clap: { pitch: 1000, decay: 0.175, density: 0.5, character: 0.5 },
                            tom: { pitch: 132, decay: 0.49, tone: 0.46, character: 0.6 },
                            cymbal: { pitch: 8050, decay: 1.7, metallic: 0.68, character: 0.4 }
                        }
                    }
                ]
            },
            
            "Disco": {
                description: "Four-on-the-floor disco grooves",
                patterns: [
                    {
                        name: "Classic Disco",
                        bpm: 118,
                        pattern: {
                            kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,1,1,1, 1,1,1,1, 1,1,1,1, 1,1,1,1],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,1],
                            cymbal: [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 52, decay: 0.55, tone: 0.4, character: 0.5 },
                            snare: { pitch: 195, decay: 0.21, snap: 0.63, character: 0.6 },
                            hihat: { pitch: 6200, decay: 0.045, color: 0.65, character: 0.7 },
                            clap: { pitch: 1040, decay: 0.165, density: 0.53, character: 0.5 },
                            tom: { pitch: 142, decay: 0.44, tone: 0.49, character: 0.5 },
                            cymbal: { pitch: 8250, decay: 1.58, metallic: 0.73, character: 0.6 }
                        }
                    },
                    {
                        name: "Nu-Disco",
                        bpm: 122,
                        pattern: {
                            kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
                            snare: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,1, 1,0,1,1, 1,0,1,1, 1,0,1,1],
                            clap: [0,0,0,0, 1,0,0,0, 0,0,0,0, 1,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,1,0,0],
                            cymbal: [1,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 54, decay: 0.5, tone: 0.45, character: 0.5 },
                            snare: { pitch: 202, decay: 0.2, snap: 0.66, character: 0.6 },
                            hihat: { pitch: 6400, decay: 0.043, color: 0.68, character: 0.7 },
                            clap: { pitch: 1100, decay: 0.16, density: 0.6, character: 0.5 },
                            tom: { pitch: 148, decay: 0.42, tone: 0.51, character: 0.5 },
                            cymbal: { pitch: 8350, decay: 1.52, metallic: 0.76, character: 0.6 }
                        }
                    }
                ]
            },
            
            "Breakbeat": {
                description: "Broken beat patterns and breaks",
                patterns: [
                    {
                        name: "Amen Break",
                        bpm: 165,
                        pattern: {
                            kick: [1,0,0,0, 0,0,1,0, 0,0,1,0, 0,0,0,0],
                            snare: [0,0,1,0, 1,0,0,0, 0,0,0,1, 1,0,0,1],
                            hihat: [1,1,0,1, 1,1,0,1, 1,1,0,1, 1,1,0,0],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,0],
                            cymbal: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 58, decay: 0.45, tone: 0.5, character: 0.6 },
                            snare: { pitch: 210, decay: 0.2, snap: 0.75, character: 0.8 },
                            hihat: { pitch: 6800, decay: 0.038, color: 0.72, character: 0.3 },
                            clap: { pitch: 1180, decay: 0.15, density: 0.68, character: 0.4 },
                            tom: { pitch: 158, decay: 0.38, tone: 0.54, character: 0.4 },
                            cymbal: { pitch: 8600, decay: 1.35, metallic: 0.8, character: 0.7 }
                        }
                    },
                    {
                        name: "Big Beat",
                        bpm: 130,
                        pattern: {
                            kick: [1,0,0,0, 1,0,0,0, 1,0,0,0, 1,0,0,0],
                            snare: [0,0,0,0, 1,0,0,1, 0,0,0,0, 1,0,0,0],
                            hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                            clap: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,0,0],
                            tom: [0,0,0,0, 0,0,0,0, 0,0,0,0, 0,0,1,1],
                            cymbal: [1,0,0,0, 0,0,0,0, 1,0,0,0, 0,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 50, decay: 0.65, tone: 0.4, character: 0.7 },
                            snare: { pitch: 195, decay: 0.23, snap: 0.7, character: 0.8 },
                            hihat: { pitch: 6600, decay: 0.04, color: 0.66, character: 0.4 },
                            clap: { pitch: 1120, decay: 0.16, density: 0.62, character: 0.5 },
                            tom: { pitch: 152, decay: 0.4, tone: 0.52, character: 0.6 },
                            cymbal: { pitch: 8450, decay: 1.42, metallic: 0.77, character: 0.6 }
                        }
                    }
                ]
            },
            
            "Experimental": {
                description: "Weird and creative patterns",
                patterns: [
                    {
                        name: "Euclidean",
                        bpm: 125,
                        pattern: {
                            kick: [1,0,0,1, 0,0,1,0, 0,1,0,0, 1,0,0,0],
                            snare: [0,0,1,0, 0,1,0,0, 1,0,0,1, 0,0,0,0],
                            hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                            clap: [0,1,0,0, 1,0,0,1, 0,0,1,0, 0,0,0,0],
                            tom: [0,0,0,1, 0,0,0,0, 0,1,0,0, 0,0,0,0],
                            cymbal: [1,0,0,0, 0,0,1,0, 0,0,0,0, 1,0,0,0]
                        },
                        soundPreset: {
                            kick: { pitch: 65, decay: 0.4, tone: 0.6, character: 0.7 },
                            snare: { pitch: 230, decay: 0.17, snap: 0.82, character: 0.9 },
                            hihat: { pitch: 7300, decay: 0.032, color: 0.78, character: 0.8 },
                            clap: { pitch: 1280, decay: 0.135, density: 0.72, character: 0.6 },
                            tom: { pitch: 140, decay: 0.45, tone: 0.55, character: 0.5 },
                            cymbal: { pitch: 8900, decay: 1.22, metallic: 0.83, character: 0.8 }
                        }
                    },
                    {
                        name: "Polyrhythm",
                        bpm: 110,
                        pattern: {
                            kick: [1,0,0,1, 0,0,1,0, 0,1,0,0, 1,0,0,0],
                            snare: [0,0,0,1, 0,0,0,1, 0,0,0,1, 0,0,0,0],
                            hihat: [1,0,1,0, 1,0,1,0, 1,0,1,0, 1,0,1,0],
                            clap: [0,0,1,0, 0,0,1,0, 0,0,1,0, 0,0,1,0],
                            tom: [0,1,0,0, 0,1,0,0, 0,1,0,0, 0,0,0,0],
                            cymbal: [1,0,0,0, 0,1,0,0, 0,0,1,0, 0,0,0,1]
                        },
                        soundPreset: {
                            kick: { pitch: 60, decay: 0.5, tone: 0.5, character: 0.6 },
                            snare: { pitch: 225, decay: 0.175, snap: 0.78, character: 0.8 },
                            hihat: { pitch: 7100, decay: 0.034, color: 0.76, character: 0.7 },
                            clap: { pitch: 1240, decay: 0.14, density: 0.7, character: 0.7 },
                            tom: { pitch: 162, decay: 0.43, tone: 0.58, character: 0.8 },
                            cymbal: { pitch: 8500, decay: 1.8, metallic: 0.8, character: 0.7 }
                        }
                    }
                ]
            }
        };
    }
    
    /**
     * Obtiene todos los géneros disponibles
     */
    getGenres() {
        return this.genres;
    }
    
    /**
     * Obtiene la descripción de un género
     */
    getGenreDescription(genre) {
        return this.presets[genre]?.description || "";
    }
    
    /**
     * Obtiene todos los patrones de un género
     */
    getPatternsByGenre(genre) {
        return this.presets[genre]?.patterns || [];
    }
    
    /**
     * Obtiene un preset específico
     */
    getPreset(genre, patternName) {
        const patterns = this.getPatternsByGenre(genre);
        return patterns.find(p => p.name === patternName);
    }
    
    /**
     * Convierte el patrón de array de números a array de booleanos
     */
    convertPatternToBooleans(pattern) {
        const converted = {};
        for (const instrument in pattern) {
            converted[instrument] = pattern[instrument].map(step => step === 1);
        }
        return converted;
    }
}
