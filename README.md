# TR-08 Drum Machine Replica V8 🥁🎛️

![TR-08 Replica](https://img.shields.io/badge/Web%20Audio-Synthesizer-orange)
![Version](https://img.shields.io/badge/Version-8.0-blue)
![MIDI](https://img.shields.io/badge/MIDI-Supported-green)
![Effects](https://img.shields.io/badge/Effects-4_Processors-purple)
![Status](https://img.shields.io/badge/Status-Complete-success)
![License](https://img.shields.io/badge/License-MIT-blue)

Una réplica completa de una batería electrónica tipo TR-08 creada con Web Audio API. Sintetiza sonidos de batería en tiempo real con parámetros modificables incluyendo **Character para personalidad única**, **soporte MIDI completo (input/output/learn/clock)**, **4 efectos profesionales por instrumento (Reverb, Delay, Distortion, Saturation)**, visualización de forma de onda, **secuenciador de 16 pasos**, **biblioteca de presets por género con sonidos optimizados**, **Song Mode para encadenar patrones** y exportación de audio en múltiples calidades.

## 🎵 Características Principales

### ✅ Funcionalidades Implementadas

#### 🆕 V8.0 - Effects Processor Profesional

1. **Reverb Effect**
   - **4 tipos de reverb**: Room, Hall, Plate, Spring
   - Control de **Mix** (dry/wet balance)
   - Control de **Room Size** (tamaño del espacio)
   - Control de **Decay Time** (0.1s - 5s)
   - Algoritmo de convolución con impulse response generado
   - Bypass individual

2. **Delay Effect**
   - Control de **Time** (10ms - 2000ms)
   - Control de **Feedback** (repeticiones)
   - Control de **Mix** (dry/wet balance)
   - Filtro lowpass en feedback loop para sonido natural
   - Bypass individual

3. **Distortion Effect**
   - **3 tipos de distorsión**: Soft Clip, Hard Clip, Fuzz
   - Control de **Drive** (intensidad)
   - Control de **Mix** (dry/wet balance)
   - Waveshaping con curvas matemáticas avanzadas
   - Pre/post gain compensation automático
   - Bypass individual

4. **Analog Saturation**
   - **3 tipos de saturación**: Tape, Tube, Console
   - Control de **Amount** (intensidad)
   - Control de **Warmth** (calidez tonal con low-shelf filter)
   - Emulación de características analógicas
   - Armónicos generados según tipo
   - Bypass individual

5. **Cadena de Efectos Independiente**
   - **6 cadenas completas** (una por instrumento)
   - Routing en serie: Input → Reverb → Delay → Distortion → Saturation → Output
   - Procesamiento en tiempo real sin latencia
   - Parámetros independientes por instrumento

6. **Interfaz de Efectos**
   - **Tabs por instrumento** para seleccionar qué editar
   - **4 módulos visuales** con controles dedicados
   - **Bypass toggles** con feedback LED-style
   - **6 presets de efectos**: Clean, Room Ambience, Echo Delay, Heavy Distortion, Vintage Tape, Dub Echoes
   - Indicadores visuales de efectos activos
   - Valores mostrados en formato legible (%, ms, s)

#### V7.0 - MIDI Support Completo

7. **MIDI Input - Recibir Notas MIDI**
   - Detecta automáticamente dispositivos MIDI conectados
   - Mapeo General MIDI Drum compatible
   - Respuesta en tiempo real con latencia mínima
   - Soporte para velocity (preparado para futuro)

8. **MIDI Output - Enviar Mensajes MIDI**
   - Envía notas MIDI cuando el secuenciador reproduce
   - Compatible con DAWs (Ableton, FL Studio, Logic, etc.)
   - Graba patrones directamente en tu DAW
   - Control mediante checkbox de activación

9. **MIDI Learn - Mapeo Personalizable**
   - Asigna cualquier nota MIDI a cualquier instrumento
   - Modo MIDI Learn con feedback visual
   - Botones dedicados por instrumento
   - Timeout automático de 10 segundos

10. **MIDI Clock Sync - Sincronización Externa**
   - Sincroniza BPM con hardware externo o DAW
   - Detección automática de MIDI Clock (24 PPQ)
   - Display de BPM externo en tiempo real
   - Soporte para Start/Stop messages

11. **Gestión de Dispositivos MIDI**
   - Listado automático de dispositivos disponibles
   - Selección de Input/Output independiente
   - Detección de conexión/desconexión en caliente
   - Botón de refresh manual

12. **Configuración MIDI**
   - Exportar mapeo MIDI como JSON
   - Importar configuraciones guardadas
   - Compartir mappings entre usuarios
   - Persistencia de configuración

#### V6.0 - Parámetro Character para Personalidad de Sonido

13. **Nuevo Parámetro 'Character' por Instrumento**
   - **4º parámetro modificable** agregado a cada instrumento
   - **24 parámetros totales** en cada preset (6 instrumentos × 4 params)
   - Da **personalidad única** a cada sonido
   - Control de **0.0 a 1.0** con etiquetas descriptivas

14. **Character por Instrumento**
   - **KICK**: Soft (0.0) → Punchy (0.5) → Hard (1.0)
     - Afecta: Ataque, resonancia, click
   - **SNARE**: Tight (0.0) → Crispy (0.5) → Snapy (1.0)
     - Afecta: Balance tonal/ruido, frecuencias de filtro
   - **HI-HAT**: Closed (0.0) → Semi-Open (0.5) → Sizzle (1.0)
     - Afecta: Duración, resonancia, apertura
   - **CLAP**: Tight (0.0) → Natural (0.5) → Roomy (1.0)
     - Afecta: Espaciado de impulsos, reverb tail
   - **TOM**: Dry (0.0) → Warm (0.5) → Boomy (1.0)
     - Afecta: Pitch sweep, resonancia, sub-oscilador
   - **CYMBAL**: Dark (0.0) → Bright (0.5) → Trashy (1.0)
     - Afecta: Número de armónicos, filtrado, metallic

15. **Implementación de Síntesis Avanzada**
   - Modificaciones dinámicas en algoritmos de síntesis
   - Filtros adaptativos según valor de character
   - Osciladores adicionales en valores extremos
   - Envolventes variables por character

16. **Interfaz de Usuario Mejorada**
   - Slider de Character con etiqueta dinámica
   - Etiquetas descriptivas que cambian en tiempo real
   - Estilo visual único para parámetro Character
   - Feedback visual en color naranja

#### V5.0 - Presets de Sonido Optimizados por Género

17. **Configuraciones Completas de Sonido**
   - **Todos los parámetros** de todos los instrumentos incluidos en cada preset
   - **24 parámetros** ajustados automáticamente por patrón (incluyendo Character)
   - Configuraciones **optimizadas para cada género musical**
   - Sonidos **auténticos** característicos de cada estilo

18. **Aplicación Automática de Parámetros**
   - Al cargar un preset, se ajustan automáticamente:
     - ✅ Kick: Pitch, Decay, Tone, Character
     - ✅ Snare: Pitch, Decay, Snap, Character
     - ✅ Hi-Hat: Pitch, Decay, Color, Character
     - ✅ Clap: Pitch, Decay, Density, Character
     - ✅ Tom: Pitch, Decay, Tone, Character
     - ✅ Cymbal: Pitch, Decay, Metallic, Character
   - **Total: 24 parámetros** actualizados instantáneamente

19. **Feedback Visual Mejorado**
   - 🎛️ Animación de sliders al aplicar preset
   - 💡 Notificación con número de parámetros actualizados
   - ✨ Efecto de pulso en controles modificados
   - 📊 Valores actualizados en tiempo real
   - 🏷️ Etiquetas de Character actualizadas dinámicamente

20. **Sonidos por Género**
   - **House**: Graves profundos, hi-hats suaves, character moderado
   - **Techno**: Kicks punchy, snares cortantes, character agresivo
   - **Hip-Hop**: Graves gordos, snares con cuerpo, character cálido
   - **Drum & Bass**: Kicks apretados, snares rápidos, character preciso
   - **Funk**: Sonidos orgánicos, grooves naturales, character natural
   - **Disco**: Clásicos brillantes, cymbal largos, character abierto
   - **Breakbeat**: Sonidos crudos, energía vintage, character crítico
   - **Experimental**: Configuraciones únicas, texturas inusuales, character extremo

#### V4.0 - Song Mode (Encadenar Patrones)

21. **Song Mode Completo**
   - Encadenar múltiples patrones para crear canciones
   - Timeline visual de la estructura de la canción
   - Reproducción automática de patrones en secuencia
   - Control de loops por patrón (1-16x)
   - Indicador en tiempo real del patrón actual
   
22. **Gestión de Patrones en Song**
   - **Agregar patrón actual** del secuenciador
   - **Agregar desde presets** de la biblioteca
   - **Reordenar** patrones (mover arriba/abajo)
   - **Editar loops** de cada patrón
   - **Eliminar** patrones individuales
   - **Limpiar** canción completa

23. **Información de la Canción**
   - Contador total de patrones
   - Total de loops
   - Duración estimada (MM:SS)
   - Vista previa de cada patrón (nombre, BPM, loops)

24. **Guardar y Cargar Canciones**
   - Guardar canciones con nombre personalizado
   - Cargar canciones guardadas
   - Eliminar canciones
   - Persistencia en localStorage

25. **Importar/Exportar**
   - **Exportar** canción como JSON
   - **Importar** canción desde JSON
   - Compartir canciones fácilmente

#### V3.0 - Biblioteca de Presets por Género

26. **Biblioteca Completa de Presets**
   - **8 géneros musicales** con múltiples patrones cada uno
   - **25+ patrones predefinidos** listos para usar
   - Navegación por tabs de género
   - Vista previa visual de patrones
   - Carga instantánea con un clic

27. **Géneros Incluidos:**
   - **House**: Basic House, House Groove, Deep House
   - **Techno**: Basic Techno, Hard Techno, Industrial
   - **Hip-Hop**: Boom Bap, Trap, Lo-Fi Hip-Hop
   - **Drum & Bass**: Basic DnB, Jungle Break, Neurofunk
   - **Funk**: Classic Funk, Funky Drummer
   - **Disco**: Classic Disco, Nu-Disco
   - **Breakbeat**: Amen Break, Big Beat
   - **Experimental**: Euclidean, Polyrhythm

28. **Presets de Sonido Integrados**
   - Cada patrón incluye configuraciones optimizadas
   - Parámetros ajustados por género
   - Sonidos auténticos característicos de cada estilo

#### V2.0 - Secuenciador de 16 Pasos

29. **Secuenciador Completo**
   - Grid de 16 pasos para cada instrumento
   - Control de tempo (BPM) ajustable de 60 a 200
   - Sincronización precisa con Web Audio API timing
   - Visualización en tiempo real del paso actual
   - Controles de transporte: Play, Stop, Reset

30. **Sistema de Patrones Personalizado**
   - Guardar patrones con nombre personalizado
   - Cargar patrones guardados
   - Eliminar patrones
   - Almacenamiento persistente en localStorage
   - Cada patrón guarda también el BPM

31. **6 Instrumentos de Batería Sintetizados**
   - **Kick Drum**: Bombo potente con control de pitch, decay y tone
   - **Snare Drum**: Caja con osciladores tonales y generador de ruido
   - **Hi-Hat**: Charles cerrado con ruido filtrado
   - **Clap**: Palmada con múltiples impulsos
   - **Tom**: Tom-tom con envolvente de frecuencia
   - **Cymbal**: Platillo con sonido metálico complejo

32. **Parámetros Modificables en Tiempo Real**
   - Cada instrumento tiene 4 parámetros únicos (Pitch, Decay, Parámetro Específico, Character)
   - Los cambios se renderizan automáticamente al modificar parámetros
   - Respuesta inmediata con actualización visual
   - Los parámetros afectan tanto al modo manual como al secuenciador

33. **Visualización de Forma de Onda**
   - Canvas con renderizado en tiempo real
   - Grid estilo osciloscopio
   - Medidor de nivel VU integrado
   - Actualización continua a 60 FPS

34. **Sistema de Exportación Profesional**
   - **Sample Rates disponibles**:
     - 44.1 kHz (Calidad CD)
     - 48 kHz (Profesional)
     - 96 kHz (Hi-Res)
     - 192 kHz (Estudio)
   - **Bit Depths disponibles**:
     - 16-bit (PCM)
     - 24-bit (PCM)
     - 32-bit Float
   - Duración de exportación configurable
   - Formato WAV sin compresión

35. **Controles Master**
   - Volumen master global
   - Reverb master ajustable
   - Mezcla en estéreo

36. **Control por Teclado QWERTY**
   - Q: Kick
   - W: Snare
   - E: Hi-Hat
   - A: Clap
   - S: Tom
   - D: Cymbal

## 📊 Comparación de Versiones

| Característica | V6.0 | V7.0 | V8.0 |
|----------------|------|------|------|
| **Effects Processor** | ❌ | ❌ | **✅** ⭐ |
| **Reverb per Instrument** | ❌ | ❌ | **✅** ⭐ |
| **Delay per Instrument** | ❌ | ❌ | **✅** ⭐ |
| **Distortion per Instrument** | ❌ | ❌ | **✅** ⭐ |
| **Analog Saturation** | ❌ | ❌ | **✅** ⭐ |
| **Effects Presets** | ❌ | ❌ | **✅** (6 presets) |
| **MIDI Support** | ❌ | **✅** | **✅** |
| **MIDI Input** | ❌ | **✅** | **✅** |
| **MIDI Output** | ❌ | **✅** | **✅** |
| **MIDI Learn** | ❌ | **✅** | **✅** |
| **MIDI Clock Sync** | ❌ | **✅** | **✅** |
| **Parámetros por preset** | **24 (4 × 6)** | **24 (4 × 6)** | **24 (4 × 6)** |
| **Parámetro Character** | ❌ | **✅** | **✅** |
| **Etiquetas descriptivas** | ❌ | **✅** | **✅** |
| **Song Mode** | ✅ | ✅ | ✅ |
| **Preset Library** | ✅ | ✅ | ✅ |
| **Total características** | 20 | 24 | **30** ⭐ |

### V7.0 vs V6.0: ¿Qué Mejoras?

#### 🎹 **NUEVO: Control MIDI Completo**
- **V6.0**: Sin soporte MIDI
- **V7.0**: MIDI Input/Output/Learn/Clock Sync **completamente integrado**

#### 🎛️ Integración con Hardware/Software
- **V6.0**: Solo control por teclado QWERTY
- **V7.0**: 
  - **Teclados MIDI** pueden tocar instrumentos
  - **Pads MIDI** (Akai MPD, Novation Launchpad, etc.)
  - **DAWs** pueden sincronizarse y grabar
  - **Hardware externo** puede controlar BPM

#### 🔄 Workflow Profesional
- **V6.0**: Drum machine standalone
- **V7.0**:
  - Integración completa con **Ableton Live**
  - Integración con **FL Studio**
  - Graba patrones en **Logic Pro**
  - Sincroniza con **hardware modular**

#### 🎚️ Personalización
- **V6.0**: Mapeo fijo de instrumentos
- **V7.0**: **MIDI Learn** para mapear cualquier control a cualquier instrumento

#### 📊 Casos de Uso Nuevos
1. **Live Performance**: Controla con pads MIDI físicos
2. **Producción**: Graba patrones directamente en DAW
3. **Jam Sessions**: Sincroniza con otros músicos vía MIDI Clock
4. **Custom Controllers**: Usa tu controlador MIDI favorito

## 🎯 Arquitectura del Proyecto

```
tr-08-replica/
│
├── index.html              # Estructura HTML principal
├── README.md              # Documentación del proyecto
│
├── css/
│   ├── style.css          # Estilos tipo TR-808 vintage
│   ├── midi-styles.css    # Estilos para sección MIDI (V7)
│   └── effects-styles.css # Estilos para effects processor (V8) ⭐
│
└── js/
    ├── effects-processor.js    # Procesador de efectos por instrumento (V8) ⭐
    ├── audio-engine.js         # Motor de síntesis + routing de efectos
    ├── waveform-visualizer.js  # Visualizador Canvas
    ├── audio-export.js         # Sistema de exportación WAV
    ├── sequencer.js            # Secuenciador de 16 pasos + MIDI out hook
    ├── preset-library.js       # Biblioteca de presets por género
    ├── song-mode.js            # Song Mode - encadenar patrones
    ├── midi-controller.js      # Controlador MIDI completo (V7)
    └── main.js                 # Controlador principal + setup effects
```

## 🚀 Cómo Usar

### Modo Manual

1. **Abrir la aplicación** en un navegador moderno (Chrome, Firefox, Edge)
2. **Reproducir instrumentos**:
   - Hacer clic en los botones ▶ de cada instrumento
   - O usar las teclas del teclado (Q, W, E, A, S, D)
3. **Modificar parámetros**:
   - Ajustar los sliders de cada instrumento
   - El sonido se actualizará automáticamente
4. **Observar la forma de onda** en tiempo real en el canvas superior

### Secuenciador

1. **Programar un patrón**:
   - Hacer clic en los pasos del grid para activarlos/desactivarlos
   - Los pasos activos se iluminan en naranja
   - Cada fila corresponde a un instrumento

2. **Controlar la reproducción**:
   - **▶ (Play)**: Inicia el secuenciador
   - **■ (Stop)**: Detiene el secuenciador
   - **↻ (Reset)**: Reinicia desde el paso 1
   - **BPM**: Ajusta el tempo (60-200 BPM)

3. **Observar el paso actual**:
   - El paso que se está reproduciendo se resalta en verde
   - La animación pulsa para indicar el beat

### Biblioteca de Presets

1. **Explorar presets por género**:
   - Hacer clic en "Show Presets" para abrir la biblioteca
   - Navegar por los tabs de género (House, Techno, Hip-Hop, etc.)
   - Ver la descripción del género y los patrones disponibles

2. **Vista previa de patrones**:
   - Cada preset muestra una vista previa visual del patrón
   - Muestra las primeras 3 filas (Kick, Snare, Hi-Hat)
   - Indica el BPM del patrón

3. **Cargar un preset**:
   - Hacer clic en "Load Pattern" en el preset deseado
   - El patrón se cargará automáticamente en el secuenciador
   - El BPM se ajustará al del preset
   - Los parámetros de sonido se optimizarán para el género
   - Aparecerá una notificación confirmando la carga

### Gestión de Patrones Personalizados

1. **Guardar un patrón personalizado**:
   - Programar el patrón deseado
   - Escribir un nombre en el campo "Pattern Name"
   - Hacer clic en "Save Pattern"

2. **Cargar un patrón**:
   - Seleccionar un patrón del dropdown
   - Hacer clic en "Load Pattern"
   - El patrón y su BPM se cargarán automáticamente

3. **Eliminar un patrón**:
   - Seleccionar el patrón a eliminar
   - Hacer clic en "Delete Pattern"
   - Confirmar la eliminación

4. **Limpiar el patrón actual**:
   - Hacer clic en "Clear Pattern"
   - Confirmar para borrar todos los pasos activos

### Song Mode - Crear Canciones Completas

1. **Acceder al Song Mode**:
   - Hacer clic en "Show Song Mode" para abrir la interfaz
   - Ver la timeline vacía lista para agregar patrones

2. **Agregar patrones a la canción**:
   - **Opción 1 - Patrón actual**:
     - Programar un patrón en el secuenciador
     - Click en "➕ Add Current Pattern"
     - Nombrar el patrón (ej: "Intro", "Verse", "Chorus")
     - Definir número de loops (1-16)
   
   - **Opción 2 - Desde presets**:
     - Click en "📚 Add from Presets"
     - Ir a la Biblioteca de Presets
     - Click en "Load Pattern" del preset deseado
     - El preset se agregará a la canción automáticamente

3. **Organizar la canción**:
   - **Reordenar**: Usar botones ↑↓ para mover patrones
   - **Editar loops**: Click en ✎ para cambiar repeticiones
   - **Eliminar**: Click en 🗑 para quitar un patrón

4. **Reproducir la canción**:
   - Click en "▶ Play Song"
   - La canción se reproducirá automáticamente
   - El patrón actual se resalta en verde
   - Click en "■ Stop" para detener

5. **Guardar y gestionar canciones**:
   - Escribir nombre en "Song name"
   - Click en "Save Song"
   - Seleccionar canción guardada del dropdown
   - Click en "Load" para cargar
   - Click en "Delete" para eliminar

6. **Exportar/Importar**:
   - **Export JSON**: Guarda la canción como archivo .json
   - **Import JSON**: Carga una canción desde archivo .json
   - Útil para compartir o hacer backup

### Effects Processor - Procesamiento por Instrumento (V8)

1. **Acceder al Effects Processor**:
   - Hacer clic en "Show Effects" para abrir el panel de efectos
   - Ver los 4 módulos de efectos disponibles
   - Seleccionar instrumento a editar con los tabs superiores

2. **Seleccionar instrumento**:
   - Tabs en la parte superior: KICK, SNARE, HI-HAT, CLAP, TOM, CYMBAL
   - Click en el tab para cambiar de instrumento
   - Cada instrumento tiene su propia cadena de efectos independiente
   
   ⚠️ **IMPORTANTE**: Los efectos que configures se aplican **solo al instrumento seleccionado**. Si quieres aplicar efectos a todos los instrumentos, debes configurarlos uno por uno.

3. **Controlar efectos individuales**:

   ⚠️ **NOTA**: Para escuchar el efecto, primero debes activarlo con el toggle (debe estar en verde = ON). Los sliders solo tienen efecto cuando el toggle está ON.

   **🌊 REVERB**:
   - **Toggle**: Click para activar (verde = ON, rojo = OFF)
   - **Mix** (0-100%): Balance dry/wet
   - **Room Size** (0-100%): Tamaño del espacio virtual
   - **Decay Time** (0.1-5s): Tiempo de decaimiento
   - **Type**: Room, Hall, Plate, Spring

   **⏱️ DELAY**:
   - **Toggle**: Click para activar
   - **Mix** (0-100%): Balance dry/wet
   - **Time** (10-2000ms): Tiempo de retardo
   - **Feedback** (0-90%): Cantidad de repeticiones

   **🔥 DISTORTION**:
   - **Toggle**: Click para activar
   - **Mix** (0-100%): Balance dry/wet
   - **Drive** (0-100%): Intensidad de la distorsión
   - **Type**: Soft Clip, Hard Clip, Fuzz

   **🎚️ SATURATION**:
   - **Toggle**: Click para activar
   - **Amount** (0-100%): Intensidad de saturación
   - **Warmth** (0-100%): Calidez tonal (low-shelf)
   - **Type**: Tape, Tube, Console

4. **Usar presets de efectos**:
   - **Clean**: Sin efectos, sonido directo
   - **Room Ambience**: Reverb suave tipo sala
   - **Echo Delay**: Delay con feedback medio
   - **Heavy Distortion**: Distorsión tipo fuzz intensa
   - **Vintage Tape**: Emulación de cinta magnética
   - **Dub Echoes**: Delay largo con reverb estilo dub

5. **Bypass de efectos**:
   - Cada efecto tiene su propio toggle ON/OFF
   - El módulo se ilumina en verde cuando está activo
   - Los efectos bypassed no consumen CPU

6. **Workflow recomendado**:
   - **Paso 1**: Selecciona el instrumento (tab)
   - **Paso 2**: Activa el efecto deseado (toggle a ON/verde)
   - **Paso 3**: Ajusta el Mix a 20-30% para empezar
   - **Paso 4**: Modifica otros parámetros mientras escuchas
   - **Paso 5**: Si no te gusta, desactiva con el toggle (OFF/rojo)
   
7. **Tips para usar efectos**:
   - **Kick**: Poca reverb (10-15% mix), distortion sutil para punch
   - **Snare**: Reverb corto (20-30% mix), delay sincronizado al tempo
   - **Hi-Hat**: Delay corto para groove, saturation para crunch
   - **Clap**: Reverb tipo plate (25-35% mix) para amplitud
   - **Tom**: Reverb room, pitch delay para efectos espaciales
   - **Cymbal**: Reverb hall largo (40-50% mix), distortion para crash agresivo

### Exportar Audio

1. **Reproducir el instrumento** que deseas exportar
2. **Configurar opciones de exportación**:
   - Seleccionar Sample Rate (44.1kHz - 192kHz)
   - Seleccionar Bit Depth (16-bit, 24-bit, 32-bit)
   - Ajustar duración (1-10 segundos)
3. **Hacer clic en "Export WAV"**
4. El archivo se descargará automáticamente con el nombre: `{instrumento}_{samplerate}Hz_{bitdepth}bit.wav`

### Controles Master

- **Master Volume**: Controla el volumen general de salida
- **Master Reverb**: Agrega reverberación a todos los instrumentos

## 🎛️ Parámetros de Cada Instrumento

### Kick Drum
- **Pitch** (20-200 Hz): Frecuencia fundamental del bombo
- **Decay** (0.1-2 s): Duración del sonido
- **Tone** (0-1): Cantidad de armónicos (filtro pasa-bajos)

### Snare Drum
- **Pitch** (100-400 Hz): Frecuencia del componente tonal
- **Decay** (0.05-1 s): Duración del sonido
- **Snap** (0-1): Cantidad de ruido/chasquido

### Hi-Hat
- **Pitch** (3000-10000 Hz): Frecuencia central del ruido
- **Decay** (0.01-0.3 s): Duración del charles
- **Color** (0-1): Brillo del sonido (filtrado)

### Clap
- **Pitch** (500-2000 Hz): Frecuencia del filtro de ruido
- **Decay** (0.05-0.5 s): Duración de la palmada
- **Density** (0-1): Número de impulsos (3-6)

### Tom
- **Pitch** (80-300 Hz): Frecuencia fundamental
- **Decay** (0.1-1.5 s): Duración del tom
- **Tone** (0-1): Cantidad de armónicos

### Cymbal
- **Pitch** (4000-12000 Hz): Frecuencia base
- **Decay** (0.5-3 s): Duración del platillo
- **Metallic** (0-1): Carácter metálico del sonido

## 📚 Tabla de Géneros y Patrones

| Género | Patrones Incluidos | BPM Range | Características |
|--------|-------------------|-----------|-----------------|
| **House** | 3 patrones | 122-128 | Four-on-the-floor, grooves clásicos |
| **Techno** | 3 patrones | 135-145 | Kicks potentes, hi-hats rápidos |
| **Hip-Hop** | 3 patrones | 85-140 | Boom bap, trap, lo-fi beats |
| **Drum & Bass** | 3 patrones | 170-176 | Breakbeats rápidos, ritmos complejos |
| **Funk** | 2 patrones | 102-108 | Grooves sincopados, swing |
| **Disco** | 2 patrones | 118-122 | 4/4 disco, hi-hats constantes |
| **Breakbeat** | 2 patrones | 130-165 | Amen break, big beat |
| **Experimental** | 2 patrones | 110-125 | Euclidean, polyrhythms |

**Total: 20 presets profesionales** organizados por género

## 🔊 Tecnologías Utilizadas

- **Web Audio API**: Síntesis de audio en tiempo real
  - OscillatorNode: Generación de ondas sinusoidales, triangulares y cuadradas
  - AudioBufferSourceNode: Generación de ruido blanco
  - BiquadFilterNode: Filtros pasa-bajos, pasa-altos y pasa-banda
  - GainNode: Control de volumen y envolventes
  - AnalyserNode: Análisis de forma de onda para visualización
  - **ConvolverNode**: Reverb por convolución con impulse responses (V8) ⭐
  - **DelayNode**: Delay con feedback loop (V8) ⭐
  - **WaveShaperNode**: Distortion y saturation analógica (V8) ⭐

- **Canvas API**: Visualización de forma de onda
  - Renderizado de osciloscopio en tiempo real
  - Medidor de nivel VU
  - Grid visual

- **JavaScript ES6+**:
  - Clases y módulos
  - Async/await para exportación
  - Event listeners y manejo de estado

- **CSS3**: Diseño responsive con gradientes y animaciones

## 📊 Formatos de Exportación

### Sample Rates
| Sample Rate | Uso Típico | Tamaño Archivo |
|------------|------------|----------------|
| 44.1 kHz | CD, Distribución | Estándar |
| 48 kHz | Video, Profesional | +9% |
| 96 kHz | Hi-Res Audio | +118% |
| 192 kHz | Mastering Studio | +336% |

### Bit Depths
| Bit Depth | Rango Dinámico | Uso |
|-----------|----------------|-----|
| 16-bit | 96 dB | CD, Streaming |
| 24-bit | 144 dB | Producción profesional |
| 32-bit Float | >1000 dB | Post-producción, masterización |

## 🎨 Interfaz de Usuario

- **Diseño Vintage**: Inspirado en la clásica Roland TR-808
- **Colores**: Esquema naranja (#ff6600) y verde (#00ff41) sobre fondo oscuro
- **Responsive**: Adaptable a dispositivos móviles y tabletas
- **Feedback Visual**: Botones con animaciones al presionar
- **Accesibilidad**: Controles claros y etiquetados

## 🔧 Síntesis de Audio - Detalles Técnicos

### Algoritmo de Síntesis por Instrumento

1. **Kick**: Oscilador seno con barrido de frecuencia + filtro pasa-bajos
2. **Snare**: 2 osciladores triangulares + ruido blanco filtrado pasa-altos
3. **Hi-Hat**: Ruido blanco con filtros pasa-altos y pasa-banda
4. **Clap**: Múltiples impulsos de ruido con retardo variable
5. **Tom**: Oscilador seno con barrido + filtro pasa-bajos resonante
6. **Cymbal**: 4 osciladores cuadrados + ruido filtrado pasa-banda

### Cadena de Señal
```
Instrumento → Síntesis → Filtros → Gain (envolvente) → Master Gain → Reverb → Analyser → Output
```

### Secuenciador - Timing Preciso

El secuenciador utiliza el sistema de timing de Web Audio API para precisión máxima:

- **Lookahead Scheduling**: Programa notas 100ms adelante
- **Scheduler Resolution**: 25ms para evitar drift
- **Step Calculation**: `(60 / BPM) / 4` segundos por paso (16th notes)
- **Visual Sync**: Sincronización de UI usando timeouts calculados

```javascript
// Fórmula de intervalo de paso
stepInterval = (60.0 / BPM) / 4

// Ejemplo: 120 BPM
stepInterval = (60 / 120) / 4 = 0.125 segundos (125ms)
```

## 📝 URIs y Rutas Funcionales

### Archivo Principal
- `/index.html` - Aplicación principal de la batería con secuenciador

### Recursos Estáticos
- `/css/style.css` - Estilos de la interfaz (incluye secuenciador)
- `/js/audio-engine.js` - Motor de síntesis
- `/js/waveform-visualizer.js` - Visualizador de forma de onda
- `/js/audio-export.js` - Sistema de exportación WAV
- `/js/sequencer.js` - Secuenciador de 16 pasos
- `/js/main.js` - Controlador de aplicación

### Almacenamiento Local
- `localStorage['tr08_patterns']` - Patrones personalizados guardados (JSON)
- `localStorage['tr08_songs']` - Canciones creadas con Song Mode (JSON)

### Biblioteca de Presets
- La biblioteca contiene 20+ patrones organizados en 8 géneros
- Cada preset incluye patrón, BPM y configuraciones de sonido
- Los presets están hardcodeados en `js/preset-library.js`

### Formato de Canciones (JSON)
```json
{
  "version": "4.0",
  "title": "TR-08 Song",
  "timestamp": 1234567890,
  "patterns": [
    {
      "name": "Intro",
      "pattern": { "kick": [...], "snare": [...], ... },
      "bpm": 128,
      "soundPreset": {...},
      "loops": 2
    }
  ],
  "totalDuration": 120.5,
  "totalLoops": 16
}
```

## ✅ Características Completadas en V8

**V8.0 - Effects Processor** implementa 4 efectos profesionales por instrumento:
- ✅ Reverb con 4 tipos (Room, Hall, Plate, Spring)
- ✅ Delay con feedback y filtrado
- ✅ Distortion con 3 tipos (Soft, Hard, Fuzz)
- ✅ Analog Saturation con 3 tipos (Tape, Tube, Console)
- ✅ 6 presets de efectos listos para usar
- ✅ Interfaz visual con tabs por instrumento
- ✅ Bypass individual por efecto
- ✅ **Efectos funcionan en TODOS los modos**: Manual, Secuenciador, Song Mode, MIDI

**V7.0 - MIDI Support** implementa control MIDI completo:
- ✅ MIDI Input para recibir notas
- ✅ MIDI Output para enviar al DAW
- ✅ MIDI Learn para mapeo personalizable
- ✅ MIDI Clock Sync para sincronización
- ✅ Gestión de dispositivos hot-plug
- ✅ Exportar/importar configuración MIDI

## 🚧 Características No Implementadas (Futuras Mejoras)

1. **Mejoras del Song Mode**
   - Exportación de canción completa a WAV (actualmente solo exporta samples individuales)
   - Copiar/pegar patrones dentro de la canción
   - Transiciones entre patrones (fade in/out)
   - Markers y secciones (Intro, Verse, Chorus, Bridge, Outro)
   - Vista de arreglo expandida tipo DAW

2. **Efectos Adicionales**
   - Compresión dinámica
   - EQ paramétrico de 3 bandas
   - Chorus/Flanger
   - Phaser
   - Send/Return buses

3. **Mejoras del Secuenciador**
   - Acentos por paso (velocity variable)
   - Swing/shuffle timing
   - Probabilidad por paso (generativo)
   - Longitud de patrón variable (8, 12, 16, 32 pasos)
   - Copy/paste de patrones entre instrumentos
   - Mute/Solo por instrumento

4. **Más Presets**
   - Agregar más géneros (Reggaeton, Afrobeat, UK Garage, etc.)
   - Variaciones de presets existentes
   - Presets contribuidos por la comunidad
   - Importar/exportar presets como archivos

5. **Preset System para Efectos**
   - Guardar configuraciones de efectos personalizadas
   - Presets de efectos por género
   - Compartir presets de efectos vía JSON

6. **MIDI CC Mapping**
   - Mapeo de MIDI CC a parámetros de efectos
   - Automatización de efectos vía MIDI
   - Control de hardware para parámetros en vivo

7. **Grabación y Exportación Avanzada**
   - Grabación de performance en tiempo real
   - Exportar loops completos del secuenciador con efectos
   - Overdubbing de instrumentos
   - Exportación a stems individuales

8. **Samples Personalizados**
   - Importar samples WAV propios
   - Capa de samples con síntesis
   - Editor de samples básico
   - Librería de samples

## 🎯 Próximos Pasos Recomendados

1. **Exportación de Canción Completa con Efectos**: Renderizar toda la canción del Song Mode con procesamiento de efectos
2. **Compresión y EQ**: Añadir compresión dinámica y ecualizador paramétrico
3. **Más Géneros**: Agregar Reggaeton, Afrobeat, UK Garage, Dubstep, etc.
4. **Swing/Shuffle**: Control de timing humanizado
5. **Arreglo Visual Expandido**: Vista tipo DAW con markers de secciones
6. **MIDI CC para Efectos**: Control de parámetros de efectos vía MIDI
7. **Mejoras de UX**: Themes de color, keyboard shortcuts mejorados, drag & drop

## 💡 Uso Recomendado

- **Producción Musical**: Crear samples y loops de batería personalizados para producciones
- **Beatmaking Rápido**: Usar presets como punto de partida y modificar según necesidades
- **Aprendizaje de Géneros**: Estudiar patrones característicos de diferentes estilos musicales
- **Inspiración Creativa**: Explorar presets de diferentes géneros para nuevas ideas
- **Educación**: Aprender síntesis de audio, timing y programación Web Audio API
- **Live Performance**: Usar presets y teclado QWERTY en presentaciones en vivo
- **Sound Design**: Experimentar con parámetros para crear sonidos únicos
- **Prototipado Rápido**: Cargar preset, modificar, exportar en minutos
- **Práctica de Timing**: Estudiar y recrear patrones clásicos de cada género

## 📱 Compatibilidad

- ✅ Chrome 89+ (Recomendado)
- ✅ Firefox 88+
- ✅ Edge 89+
- ✅ Safari 14.1+ (macOS/iOS)
- ✅ Opera 75+

**Nota**: Se recomienda usar auriculares para una mejor experiencia de audio.

## 🎓 Aprendizaje

Este proyecto demuestra:
- **Síntesis de audio en tiempo real** con Web Audio API
- **Manejo de múltiples nodos** de audio y enrutamiento de señal
- **Timing preciso** usando Web Audio API clock (lookhead scheduling)
- **Secuenciación musical** con programación de eventos
- **Visualización de datos de audio** con Canvas API
- **Exportación de audio** con diferentes configuraciones (sample rate, bit depth)
- **Gestión de estado** y persistencia con localStorage
- **Diseño de interfaces** de usuario para aplicaciones de audio
- **Arquitectura modular** en JavaScript ES6+

## 📄 Licencia

MIT License - Libre para uso personal y comercial

## 👨‍💻 Créditos

Inspirado en la legendaria Roland TR-808 Rhythm Composer y la moderna TR-08 Boutique.

---

## 🆕 Novedades V5.0

### 🎛️ Presets de Sonido Optimizados por Género
La versión 5.0 lleva los presets al siguiente nivel con **configuraciones completas de sonido** para cada género musical:

✅ **18 parámetros optimizados** por preset (todos los instrumentos)  
✅ **Aplicación automática** al cargar preset  
✅ **Feedback visual** con animación de sliders  
✅ **Notificación** de parámetros actualizados  
✅ **Sonidos auténticos** característicos de cada género  
✅ **Configuraciones profesionales** listas para usar  

### 🎨 Ejemplos de Configuraciones por Género:

**House:**
- Kick: Grave profundo (50-60 Hz), decay medio-largo
- Hi-Hat: Suave y continuo, color medio
- Snare: Snap moderado, decay controlado

**Techno:**
- Kick: Punchy y apretado (65-75 Hz), decay corto
- Hi-Hat: Brillante y rápido, color alto
- Snare: Cortante con snap alto

**Hip-Hop:**
- Kick: Gordo y profundo (40-48 Hz), decay largo
- Snare: Con cuerpo, snap medio-bajo
- Hi-Hat: Discreto, color medio-bajo

### Antes vs Ahora:

| Característica | V4 | V5 |
|----------------|----|----|
| Parámetros por preset | 2-3 | **18** |
| Instrumentos configurados | Parcial | **Todos** |
| Feedback visual | Básico | **Animado** |
| Notificación | Nombre | **+ Contador** |
| Sonidos optimizados | ❌ | ✅ |

---

## Novedades V4.0

### 🎼 Song Mode - Crea Canciones Completas
La versión 4.0 introduce **Song Mode**, un sistema completo para encadenar patrones y crear estructuras musicales complejas:

✅ **Timeline visual** de la estructura de tu canción  
✅ **Encadenamiento automático** de patrones  
✅ **Control de loops** por patrón (1-16x)  
✅ **Reproducción continua** con transiciones suaves  
✅ **Reordenar patrones** con botones ↑↓  
✅ **Guardar/cargar canciones** completas  
✅ **Exportar/importar** como JSON  
✅ **Indicador en tiempo real** del patrón actual  

### Flujo de Trabajo Revolucionario

**V1.0**: Programación manual de instrumentos  
**V2.0**: + Secuenciador programable  
**V3.0**: + Presets instantáneos por género  
**V4.0**: + **Song Mode - Canciones completas**

### Ejemplo de Flujo de Trabajo V4:

```
1. Cargar preset "Basic House" (Intro) → 2 loops
2. Cargar preset "House Groove" (Verse) → 4 loops  
3. Crear patrón custom (Breakdown) → 2 loops
4. Cargar preset "House Groove" (Drop) → 8 loops
5. Usar patrón del paso 3 (Outro) → 2 loops

= Canción completa de 18 loops (≈1:30 min a 128 BPM)
```

### Casos de Uso del Song Mode:

- 🎬 **Estructura completa**: Intro → Verse → Chorus → Bridge → Outro
- 🔄 **Variaciones progresivas**: Mismo patrón con diferente número de loops
- 🎭 **Live sets**: Preparar sets completos para presentaciones
- 💾 **Proyectos guardables**: Volver a tus canciones cuando quieras
- 📤 **Compartir**: Exporta como JSON y comparte con otros

### Comparación de Versiones:

| Feature | V1 | V2 | V3 | V4 |
|---------|----|----|----|----|
| Síntesis en tiempo real | ✅ | ✅ | ✅ | ✅ |
| Secuenciador 16 pasos | ❌ | ✅ | ✅ | ✅ |
| Biblioteca de presets | ❌ | ❌ | ✅ | ✅ |
| Song Mode | ❌ | ❌ | ❌ | ✅ |
| Encadenar patrones | ❌ | ❌ | ❌ | ✅ |
| Guardar canciones | ❌ | ❌ | ❌ | ✅ |
| Timeline visual | ❌ | ❌ | ❌ | ✅ |

---

## 🆕 Novedades V8.0

### 🎛️ Effects Processor - Procesamiento Profesional por Instrumento
La versión 8.0 añade un **procesador de efectos de nivel profesional** con cadenas independientes por instrumento:

✅ **4 efectos completos**: Reverb, Delay, Distortion, Saturation  
✅ **6 instrumentos × 4 efectos** = 24 cadenas independientes  
✅ **Algoritmos avanzados**: Convolución, waveshaping, emulación analógica  
✅ **Bypass individual** por efecto con feedback visual LED  
✅ **6 presets de efectos** profesionales listos para usar  
✅ **Interfaz intuitiva** con tabs por instrumento  
✅ **Procesamiento en tiempo real** sin latencia audible  

### 🎨 Tipos de Efectos Implementados:

**🌊 REVERB:**
- **4 tipos diferentes**: Room (sala), Hall (auditorio), Plate (placa), Spring (resorte)
- Generación algorítmica de impulse responses
- Controles: Mix, Room Size, Decay Time

**⏱️ DELAY:**
- Delay con feedback loop y filtro lowpass
- Sincronizable al tempo del proyecto
- Controles: Time (10-2000ms), Feedback, Mix

**🔥 DISTORTION:**
- **3 tipos de distorsión**: Soft Clip (suave), Hard Clip (dura), Fuzz (fuzz)
- Waveshaping con curvas matemáticas avanzadas
- Compensación automática de ganancia
- Controles: Drive, Type, Mix

**🎚️ ANALOG SATURATION:**
- **3 emulaciones analógicas**: Tape (cinta), Tube (válvulas), Console (consola)
- Generación de armónicos característicos
- Control de warmth con filtro low-shelf
- Controles: Amount, Warmth, Type

### 🎭 Presets de Efectos Incluidos:

1. **Clean**: Sin efectos, sonido directo
2. **Room Ambience**: Reverb suave tipo sala de ensayo
3. **Echo Delay**: Delay con feedback medio, perfecto para grooves
4. **Heavy Distortion**: Distorsión tipo fuzz intensa para sonidos agresivos
5. **Vintage Tape**: Emulación completa de cinta magnética con calidez
6. **Dub Echoes**: Delay largo con reverb estilo dub jamaicano

### Arquitectura Técnica V8:

```
┌─────────────┐     ┌──────────┐     ┌───────┐     ┌────────────┐     ┌────────────┐     ┌────────┐
│ Instrument  │────▶│  Reverb  │────▶│ Delay │────▶│ Distortion │────▶│ Saturation │────▶│ Master │
│  Synthesis  │     └──────────┘     └───────┘     └────────────┘     └────────────┘     └────────┘
└─────────────┘

Cada instrumento tiene su propia cadena de efectos independiente.
Procesamiento en serie: Input → Reverb → Delay → Dist → Sat → Output
```

### Comparación V7 vs V8:

| Característica | V7.0 | V8.0 |
|----------------|------|------|
| **Effects per Instrument** | ❌ | **✅** |
| **Reverb** | Master only | **✅ Per instrument + 4 types** |
| **Delay** | ❌ | **✅ Per instrument** |
| **Distortion** | ❌ | **✅ Per instrument + 3 types** |
| **Analog Saturation** | ❌ | **✅ Per instrument + 3 types** |
| **Effects Presets** | ❌ | **✅ 6 presets** |
| **Independent Chains** | ❌ | **✅ 6 chains** |
| **Bypass Controls** | ❌ | **✅ Individual** |
| **MIDI Support** | **✅** | **✅** |
| **Character Parameter** | **✅** | **✅** |

### Casos de Uso de los Efectos:

**🥁 Kick:**
- Distortion suave para agregar punch y presencia
- Saturation tipo tape para calidez y cuerpo
- Reverb room mínimo para pegamento

**🥁 Snare:**
- Reverb plate corto para amplitud natural
- Delay sincronizado para groove espacial
- Saturation console para brillo analógico

**🎩 Hi-Hat:**
- Delay corto (50-100ms) para groove rítmico
- Saturation tape para crunch vintage
- Reverb spring para carácter único

**👏 Clap:**
- Reverb hall largo para ambientes grandes
- Distortion fuzz para energía agresiva
- Delay con feedback para efectos especiales

**🎵 Tom:**
- Reverb room para profundidad
- Pitch delay para efectos creativos
- Saturation tube para armónicos ricos

**🥁 Cymbal:**
- Reverb hall extenso para crashes épicos
- Distortion para rides agresivos
- Delay largo para decaimientos extensos

---

## 🌟 Evolución del Proyecto

**V1.0**: Síntesis básica de instrumentos  
**V2.0**: + Secuenciador de 16 pasos  
**V3.0**: + Biblioteca de presets por género  
**V4.0**: + Song Mode para canciones completas  
**V5.0**: + Presets de sonido optimizados  
**V6.0**: + Parámetro Character para personalidad  
**V7.0**: + MIDI Support completo  
**V8.0**: + **Effects Processor profesional** ⭐

---

**¡Disfruta creando beats épicos con efectos de nivel profesional en TR-08 Replica V8! 🥁🎛️🔥**
