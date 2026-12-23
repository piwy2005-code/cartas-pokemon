# Trainer Pass v1.0.0

Pantalla de juego independiente del menú mediante portal React; los cuatro objetos aparecen también antes de iniciar (deshabilitados), y durante el juego se mantienen debajo de las teclas. No cambia la clave de almacenamiento.

Prueba móvil: `npm run dev -- --host 0.0.0.0`, abre la URL Network en el teléfono conectado a la misma red privada.

# Trainer Pass 2.0 — Pokémon Arcade

Versión de desarrollo v0.8.0: Adventure, Planner e integración. React + Vite + JavaScript + CSS.

## Prueba local

Extraer el ZIP en una carpeta independiente y abrirla en VS Code. En PowerShell dentro de esa carpeta:

```powershell
npm install
npm run dev
```

Abrir la URL indicada por Vite. Para comprobar la compilación: `npm run build`.

## Alcance

- Navegación real por hash entre cinco secciones, compatible con alojamiento estático.
- Diseño adaptable, ilustración SVG local de Metagross, contador de días juntos.
- Economía, minijuegos, canjes, historia y Planner aún no implementados. Los botones no disponibles están deshabilitados deliberadamente.
- No se modifica ni se borra localStorage de la versión anterior.
- Google Fonts es opcional; hay tipografías de respaldo.
- La edición base está definida en `src/data/content.js`; la expansión navideña será una etapa posterior, no una segunda aplicación.
- `base: './'` en Vite prepara rutas de producción relativas. GitHub Pages necesitará configurar el despliegue del directorio `dist` cuando se apruebe la versión.

El ZIP no incluye `.git`, `node_modules`, ni `dist`. No sustituir la rama main hasta aprobar el prototipo. No se pudo instalar dependencias ni comprobar la compilación en el entorno de creación por falta de acceso a npm.

## v0.2.0 + v0.3.0 (entrega acumulativa)
- Se conserva el diseño original con detalles de interfaz arcade y foco en el saldo.
- PokéBank: regalo único de 100 monedas (valor provisional), historial, saldo, estadísticas y récords.
- Guardado versionado `trainer-pass:save:v1`; no borra las claves de Trainer Pass original.
- La lógica de premios por partidas está preparada y probada, pero no conectada a juegos todavía. No hay canjes ni partidas simuladas.
- Los datos son locales al navegador y manipulables; no hay cuentas ni sincronización. Evitar jugar en varias pestañas simultáneamente.
- Si la partida es inválida, se bloquea el guardado para evitar sobrescribirla. No borrar datos sin respaldo.
- `npm test` ejecuta pruebas unitarias sin dependencias; `npm install`, `npm run dev` y `npm run build` para probar la interfaz.
- Navidad será una expansión posterior sobre la misma economía.

## v0.5.0 — Arcade funcional
- Porygon Sudoku: generación aleatoria con solución única, tres niveles aproximados por número de casillas vacías, cronómetro, teclado y controles táctiles. 50 monedas al resolver; puntuación basada en dificultad, tiempo y errores.
- Poké Rhythm: tres velocidades, cuatro carriles (D F J K o controles táctiles), tonos originales sintetizados por Web Audio, ventanas de precisión, combos y puntuación normalizada. 40 monedas al alcanzar 45% de los puntos. El juego se cancela al ocultar la pestaña.
- Ambos juegos conceden 30 monedas adicionales al mejorar un récord previo. La primera partida establece la referencia. Los récords son globales por juego, no por dificultad.
- Se conserva la clave de guardado de v0.3.0. Para recuperar el progreso, utiliza el mismo navegador, host y puerto (normalmente http://localhost:5173). Cierra el servidor anterior antes de iniciar este.
- Las partidas en curso no se guardan. No hay premios por abandonar. El catálogo y la historia siguen siendo preliminares.
- Pruebas: `npm test` (11 pruebas); `npm run build` y prueba audiovisual en el navegador pendientes de comprobación local.

## v0.6.0 — cambios acumulativos
- Mobile-first: durante los juegos en pantallas pequeñas se oculta el menú general; controles táctiles ampliados. Sudoku guarda su tablero, tiempo y notas; se pausa al ocultar la pestaña. Rhythm cancela la partida si se oculta la pestaña para evitar desincronización; no pierde monedas.
- `src/games/catalog.js` contiene metadatos, niveles, premios y bonos. `src/games/registry.jsx` relaciona el ID con el componente React. Para añadir un juego, agrega su implementación y sus entradas en ambos archivos, y usa `completeGame({game,level,id,score,metrics})` tras una victoria. No hace falta editar economía ni almacenamiento. Los niveles actuales se generan a partir del catálogo.
- Premios Sudoku 50/100/150, Rhythm 40/60/80. Récords por nivel (+30 al mejorar), Sudoku sin errores +25, Rhythm 90% +15 o 100% +40. Los récords previos aparecen como históricos.
- PokéMarket: 20 recompensas configurables en `src/data/rewards.js`, filtros, confirmación, registro de canjes pendientes, disfrutados y cancelados con reembolso. Sin caducidad. Los precios son provisionales.
- Se mantiene la clave `trainer-pass:save:v1` y se añaden canjes sin borrar el saldo anterior. No sincroniza dispositivos. No usar dos pestañas simultáneamente para realizar transacciones.
- Para probar desde un teléfono conectado a la misma Wi-Fi: `npm run dev -- --host 0.0.0.0`, abre la URL Network indicada por Vite; puede requerir permitir el acceso en el firewall de Windows. El almacenamiento del teléfono es independiente del de localhost.
- Guitar Dex queda previsto para después de la expansión navideña. Adventure y Planner siguen pendientes. No incluye un menú de desarrollo para generar monedas ficticias.
- Ejecuta `npm test` y `npm run build`. Pruebas unitarias de economía, juegos y tienda aprobadas; compilación y pruebas móviles reales pendientes.

## v0.7–0.8: Adventure, Planner e integración
- Operación Señal: tres capítulos secuenciales, tres objetos, un secreto y cuatro logros reclamables una vez. Contenido inicial provisional en `src/data/story.js`.
- Planner: ideas con categoría y detalles, guardado y retiro voluntario.
- Respaldo JSON desde Planner: reemplaza el progreso con confirmación; no incluye el Sudoku en curso. No compartir el archivo públicamente.
- Migración automática del guardado v1: monedas, récords y canjes conservados. Las estadísticas de PokéBank excluyen reembolsos de ganancias y los descuentan del gasto neto.
- Pendientes: compilación y prueba visual en navegador/teléfono; expansión navideña y Guitar Dex (después de Navidad). No se ha desplegado.

## v0.9.1 — Game Shop y asistencias
- Ocho consumibles, mochila en el encabezado, compras con PokéCoins, compra y uso directo durante la partida.
- Sudoku: tres vidas; al agotarlas se puede usar una poción o comenzar gratis. Escáner, escudo y cronómetro congelado. Los borradores anteriores conservan tablero y reciben tres vidas si no tenían ese campo.
- Rhythm: velocidad lógica y sonidos al 70% durante 10 segundos, ventanas ampliadas, escudo y recuperación del combo. Los sonidos se disparan desde el reloj de juego por fotograma; comprobar latencia en teléfonos. Durante Rhythm el botón de compra y uso es directo (sin diálogo que interrumpa el ritmo).
- Récords asistidos separados, sin bonificaciones de perfección, con premio base y posibilidad de superar récord asistido. Inventario incluido en JSON; el Sudoku en curso continúa fuera de ese respaldo.
- Las transacciones de compra y consumo se guardan juntas. El tablero de Sudoku se guarda por separado; un cierre abrupto justo al usar un objeto podría conservar el gasto sin conservar el efecto.
- Pendientes: calendario, rachas, nuevo prólogo, Navidad, Guitar Dex, prueba real en móvil y compilación local.

## v0.9.2
- BAG tiene ancho independiente del botón global.
- Rhythm muestra cuatro accesos rápidos siempre visibles durante la partida; tocar utiliza existencias o compra directamente al precio mostrado.
- Motor de calendario y rachas en `src/services/calendar.js`, catálogo de temporadas en `src/data/seasons.js`. El catálogo diario está vacío intencionalmente hasta escribir los capítulos de Navidad. Los tres capítulos anteriores se conservan.
- Fecha de México central. Los capítulos pasados no caducan; solo cuenta para racha el capítulo de su fecha. Bonos semanales 5, 10, 20, 30, 40 y 50 monedas (tope semanal).

# v1.0.0 — Prólogo y economía proporcional

Regla común: floor(reward * score / maxScore), configurada por nivel en src/games/catalog.js. Sudoku paga al resolver, con su puntuación de tiempo/errores; Rhythm paga al finalizar incluso debajo de 45%, sin récord ni bono por debajo del umbral. Las partidas de cero puntos quedan registradas con movimiento de cero para impedir duplicados. Los premios adicionales se conservan. No se cambia el formato de guardado ni el origen del almacenamiento. El prólogo conserva los tres IDs existentes y añade dos capítulos. Navidad aún no está incluida; el calendario permanece sin capítulos diarios. Diseño de Guitar Dex en docs/Guitar_Dex.md, no implementado.

## v1.0.1 — Ajustes antes de Navidad
- Objetos de Sudoku visibles durante la partida, con icono, cantidad o precio.
- Nuevo tablero vuelve a la selección de dificultad; abandonar pide confirmación.
- Rhythm genera secuencias por semilla de 32 bits, conservando BPM y número de notas; máximo dos notas seguidas en el mismo carril.
- Instrucciones plegables y navegación compacta.
- Navidad aún no se activa: esta revisión estabiliza la base antes de la expansión.
- 38 pruebas de lógica ejecutadas; compilación y prueba visual pendientes.

## v1.1.1 — Operación Estrella Polar
Actualización acumulativa para extraer en la raíz de cartas-pokemon, sin borrar .git, node_modules ni package-lock.json. Ejecutar npm install para sincronizar la versión del lockfile, npm test, npm run build y npm run dev -- --host 0.0.0.0 --port 5173 --strictPort.
Completar el prólogo abre 24 capítulos diarios (diciembre 2026, horario de Ciudad de México). Los pendientes no caducan, solo el capítulo del día cuenta para la racha. La decoración permanece hasta el 31 inclusive. La entrega especial del 24 no exige completar capítulos diarios. Los cinco artículos de Navidad solo se venden durante la temporada desbloqueada; los canjes existentes permanecen. El contenido de esta primera edición utiliza diálogos y preguntas de elección, no laberintos ni retos arcade integrados. El epílogo se incorporará en v1.1.1. Los datos de capítulos están en src/data/seasons.js; el cliente no puede impedir que se inspeccione el código o se cambie el reloj. No incluye contenido del regalo físico. La nieve respeta prefers-reduced-motion.

## v1.1.1
- Epílogo del 25 al 31 de diciembre, manteniendo identificadores anteriores.
- Recompensas reales ×10; consumibles y ganancias sin cambios. Canjes históricos conservan precio original.
- Caja de invierno: sorpresa opcional a acordar, distinta del regalo del 24.
- Paisaje invernal SVG original, calendario separado y decoración responsive. Corregido acertijo ambiguo del día 10.

## v1.1.2
El epílogo permanece oculto y no se puede completar hasta finalizar los 24 capítulos de Navidad; además respeta sus fechas originales. El regalo del 24 sigue independiente. Adventure y BAG comparten una cuadrícula de coleccionables con iconos individuales. No incluye enero ni cambios de dependencias.

## v1.2.1 Music Collection
Demo con 5 canciones integradas directamente en Guitar Dex. El reto principal es tocar un fragmento y adivinar la canción al terminar. Incluye modo práctica, modo misterio, metrónomo, velocidad ajustable y Toxtricity como anfitrión. No hay detección automática por micrófono; la demo sirve para validar el concepto del regalo con un guitarrista real.

## v1.2.2 Gift Edition
- Guitar Dex: la identificación de canciones solo se presenta después de completar un fragmento importado. Repetir no reinicia las pistas ni liquida premios. Los 18 títulos requieren arreglos autorizados; no se suministran transcripciones comerciales.
- 12 recompensas adicionales inspiradas en el HTML inicial, con precios x10.
- Sin nuevas dependencias. Mantener la rama guitar-dex hasta aprobar la actualización.

## v1.2.4 — Guitar Dex: desafío único

Cinco fragmentos de prueba (no transcripciones verificadas). Sin listado de títulos ni artistas antes de resolver. Respuesta escrita, 100 puntos menos por error, pistas a 10 PokéCoins, progreso persistente incluido en el respaldo, premio proporcional único por canción sin bono adicional de récord. Los desafíos pendientes se pueden retomar y los resueltos salen del sorteo. No hay evaluación por micrófono.

## v1.5.3 — The Polar Star Finale
Seis pruebas persistentes del 24 de diciembre. Los capítulos 3, 7, 14, 21 y 23 proporcionan los objetos requeridos; los fragmentos dejan de aparecer en la mochila al completar el final, sin borrar el historial de capítulos. El regalo independiente y el epílogo conservan sus reglas. Catálogos JSON indentados.

Laboratorio local: `http://localhost:5173/?tester=1#adventure` (solo Vite DEV). Usa sessionStorage, saldo ficticio, diez consumibles de cada tipo y capítulos 1–23 completados. Reiniciar elimina únicamente las claves de prueba. No exportar ni importar la partida ficticia como progreso real. Los juegos futuros no están implementados.

### v1.5.3
Expedición inmersiva: Luis único controlable, joystick, teclado, cámara, mapas ampliados, NPC, mochila contextual y selector de zonas de laboratorio. Arte SVG original provisional. Pantalla completa y orientación dependen del navegador. Los acertijos conservan la progresión anterior; el selector de laboratorio no concede recompensas ni completa pruebas previas.

### v1.5.5
HUD compacto aislado, cámara adaptable, retratos y sprites Pokémon de PokeAPI (requieren conexión, con alternativa local), pruebas de terminal y brújula.

### v1.5.10
- Selección de objetos contextual sin repetir conversación; mochila con iconos.
- Reactor visual con distribución de energía, interferencia constructiva, tres fragmentos y estabilización. Guardado de fase y parámetros en la expedición.

### v1.5.10
- Conexiones de color, acertijos de energía y fragmentos con orientación radial.

### v1.5.10
Logros de habilidad, secreto, Soulmate Dex, rangos de entrenador y clasificación de Rhythm.

### v1.6.1 — Rhythm Advanced
Notas sostenidas, controles de pulsación y liberación, modos infinito y supervivencia con tres vidas, dificultad progresiva y registros separados. Infinito finaliza voluntariamente; abandonar no acredita premios. Recompensa de modos continuos limitada al máximo de la dificultad por sesión.
