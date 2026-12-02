# Guitar Dex — especificación de diseño (posterior a Navidad)

Toxtricity dirige un arcade musical para tocar una guitarra real. No se implementa todavía. React presenta la interfaz; JavaScript puro maneja el motor y Web Audio el reloj y metrónomo. Sin micrófono no se afirma que se haya reconocido la ejecución.

## Modalidades y flujo
- Guess the Song: título oculto, interpretar secuencia y elegir respuesta al finalizar.
- Play the Song: título visible, seguir las indicaciones.
- Mystery Song: título oculto, pistas que reducen el máximo de puntos disponible.
- Preparación: afinación, capo, BPM, compás, dificultad, diagramas y referencia autorizada si existe. Cuenta regresiva de un compás. Interpretación: acorde actual y siguiente, tiempo restante, rasgueos, silencios, acentos, metrónomo, progreso. Resultado: duración, dificultad, puntuación, respuesta correcta y monedas; sin precisión musical ficticia.

## Modelo de datos
Usar pulsos enteros (ticks), por ejemplo 480 por negra. Separar eventos de acordes y de rasgueo; permitir cambios a mitad de compás, subdivisiones, silencios y acentos. Definir BPM y unidad de pulso explícitamente (negra por defecto), compás, afinación de seis cuerdas grave a aguda, capo, posiciones y digitación; un acorde puede tener varias digitaciones. Secciones con inicio y fin en ticks. Incluir identificador estable, artista, título, dificultad, respuestas y pistas, licencia/procedencia, duración total. Las letras, transcripciones y grabaciones requieren autorización o dominio público aplicable.

## Motor
Compilar ticks en segundos mediante el mapa de tempo. Usar AudioContext.currentTime como referencia cuando el audio esté activo, performance.now como alternativa. Programar clics del metrónomo con anticipación y dibujar el estado con requestAnimationFrame. No acumular intervalos. Pausar si se oculta la página, conservar posición y reiniciar con cuenta previa. Si cambia el tempo de práctica, no mezclar récords de distintas configuraciones. Los diagramas muestran cuerdas, trastes, dedos, cuerdas abiertas y silenciadas; no son partituras.

## Archivos propuestos
src/games/guitar/{Guitar.jsx,engine.js,charts.js,ChordDiagram.jsx,Metronome.js,guitar.css}; src/data/guitar/{songs.js,chords.js}; registro y catálogo existentes. Validación del esquema y editor futuro con previsualización, importar/exportar JSON y prueba del metrónomo; almacenamiento local y publicación de canciones autorizadas por actualización. En modo misterio el título no es secreto frente a quien inspecciona el código.

## Puntuación inicial propuesta
Play: 1000 puntos por completar la secuencia (proporción de avance). Guess/Mystery: hasta 600 por avance y 400 por respuesta correcta; pistas descuentan 100 cada una, máximo 3. No otorgar precisión no medida. Premio = floor(premio máximo × puntos / puntuación máxima). El denominador permanece fijo aunque use pistas. Recompensa solo al finalizar, sin premiar abandonos; récords separados por canción/modalidad/dificultad. Valores sujetos a revisión.

## MVP y fases
1. Una canción original corta, 4/4, afinación estándar, sin capo, cuatro acordes y metrónomo, cuenta previa, pantalla móvil y resultados.
2. Guess y Mystery, patrones variables, silencios y acentos, varias canciones y pruebas temporales.
3. Editor de canciones, importación/exportación y validación.
4. Investigar micrófono solo si aporta valor: detección de notas monofónicas mediante autocorrelación/YIN; reconocimiento polifónico de acordes requiere análisis espectral (STFT/CQT), cromas y clasificación, con evaluación de ruido, afinación, latencia y errores. No prometer precisión ni acceso en HTTP de red local; se necesitará contexto seguro y permiso.
