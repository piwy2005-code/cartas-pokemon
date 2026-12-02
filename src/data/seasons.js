// Stable IDs: append future seasons, never renumber published chapters.
import {chapters} from './story.js';
const rows=[
['La región olvidada','Metagross','La credencial CERO abre un mapa nevado. La estrella que alimenta la región ha perdido tres fragmentos. Una baliza indica el norte.','¿Qué tipo de Pokémon es inmune a ataques de tipo eléctrico por su tipo, sin considerar habilidades?',['Agua','Tierra','Acero'],1,25],
['El mensaje congelado','Porygon','Intercepté el código QPMBS. Cada letra fue desplazada una posición hacia delante en el alfabeto latino de 26 letras.','Descifra el mensaje.',['POLAR','SOLAR','QOLAR'],0,50],
['El extraño Delibird','Delibird','Tengo tres cajas: una roja, una azul y una verde. Solo una contiene la brújula. Las etiquetas dicen: roja: está aquí; azul: no está en la roja; verde: está en la azul. Exactamente dos etiquetas son verdaderas.','¿Dónde está la brújula?',['Roja','Azul','Verde'],1,50,'Brújula polar'],
['El laboratorio de Porygon','Porygon','El panel de cuatro por cuatro usa 1 a 4 una vez por fila, columna y bloque 2×2. Filas: 1 · · 4 / · 4 1 · / 2 · 4 · / · 3 · 1. Porygon exige el código formado por las dos casillas centrales de la primera fila.','¿Cuál es el código?',['23','32','24'],0,50],
['Huellas en la nieve','Metagross','Las huellas alternan pares de símbolos. Los tamaños son 1, 1, 2, 3, 5, 8. Snorlax sostiene que la siguiente huella es la suya.','¿Cuál es el siguiente tamaño?',['11','13','16'],1,50],
['El comerciante sospechoso','Rotom','Tres baterías idénticas cuestan 90 monedas. Una batería y dos fusibles cuestan 50.','¿Cuánto cuesta un fusible?',['10','15','20'],0,50],
['El primer fragmento','Metagross','Una puerta responde a ondas coherentes de igual amplitud. Necesitamos máxima amplitud en el receptor.','¿Qué diferencia de fase conviene?',['π','π/2','0'],2,100,'Fragmento estelar I'],
['La frecuencia perdida','Loudred','El transmisor marca 120 pulsos por minuto. El guardia solo abre si introduces el intervalo entre pulsos.','¿Cuántos segundos hay entre pulsos?',['0.5','2','1.2'],0,50],
['El bosque silencioso','Snorlax','Dormí en el estado fundamental. Al despertar encontré un cartel: el sendero seguro no cruza el río ni pasa por la cueva.','¿Qué ruta elegimos?',['Río y bosque','Bosque y colina','Cueva y colina'],1,25],
['El acertijo de Alakazam','Alakazam','Cuatro interruptores A, B, C, D están encendidos o apagados. Exactamente dos están encendidos. A y B tienen estados opuestos; C y D tienen estados opuestos; si A está encendido, C también lo está. D está apagado y A está encendido.','¿Qué par está encendido?',['A y C','A y D','B y C','B y D'],0,100],
['La cueva de hielo','Metagross','Desde la entrada puedes avanzar norte, este, sur u oeste. El mapa indica dos pasos al norte, uno al este y uno al sur.','¿Dónde terminas respecto a la entrada?',['Noreste','Sureste','Noroeste'],0,50],
['El archivo secreto','Porygon','El archivo usa mecánicas de Pokémon Esmeralda: antes de la división físico/especial por movimiento, la categoría dependía del tipo.','¿Cuál de estos tipos era físico en tercera generación?',['Siniestro','Fantasma','Dragón'],1,50],
['El tren de medianoche','Delibird','El tren A sale antes que B. C sale después de B. D sale antes de A.','¿Cuál es el orden?',['D A B C','A D C B','D B A C'],0,50],
['El segundo fragmento','Rotom','Dos resistencias de 6 Ω en paralelo alimentan el segundo fragmento. No preguntes por qué conecté el circuito a una tostadora.','¿Resistencia equivalente?',['12 Ω','6 Ω','3 Ω'],2,100,'Fragmento estelar II'],
['El Snorlax desaparecido','Snorlax','No desaparecí. Estaba minimizando mi energía potencial. El almacén tiene tres niveles: -2, 0 y 3 metros.','¿Dónde buscar primero, si la masa es positiva?',['Nivel -2','Nivel 0','Nivel 3'],0,25],
['La estación abandonada','Porygon','El candado usa una representación binaria: 101101.','¿Cuál es su valor decimal?',['43','45','53'],1,50],
['La tormenta','Alakazam','El viento empuja hacia el este a 3 m/s. El vehículo avanza al norte a 4 m/s respecto al aire.','¿Magnitud de la velocidad respecto al suelo?',['7','5','1'],1,50],
['El taller de Rotom','Rotom','La máquina consume 60 W durante 10 segundos. Metagross exige que deje de confundir potencia con energía.','¿Energía consumida?',['6 J','600 J','60 J'],1,50],
['La falsa estrella','Metagross','Hay tres objetos. A y B tienen igual masa; B y C tienen igual volumen; A tiene el doble del volumen de B.','¿Cómo se compara la densidad de A con B?',['Es la mitad','Es igual','Es el doble'],0,50],
['El misterio de Metagross','Metagross','El protocolo secreto no trata solo de energía. Hay una entrega reservada para Luis el 24. El archivo usa la clave de tres cifras: suma 12, primera doble de última, segunda suma de ambas.','¿Cuál es la clave?',['462','624','246'],0,50],
['El último fragmento','Alakazam','Para abrir el núcleo se tiran dos dados justos de seis caras. Sabemos que la suma es par. Alakazam apuesta a que ambos son seis.','¿Probabilidad condicional de que ambos sean seis?',['1/36','1/18','1/12','1/6'],1,100,'Fragmento estelar III'],
['La torre polar','Rotom','La torre acepta una frecuencia doble de la original de 440 Hz y una longitud de onda mitad de la original en el mismo medio.','¿Qué frecuencia debemos enviar?',['220 Hz','440 Hz','880 Hz'],2,50],
['Antes de Navidad','Delibird','El núcleo está preparado. Una entrega no digital espera su momento. La última coordenada se obtiene de 27 + 9 + 2023.','¿Cuál es el código?',['2059','2050','2069'],0,25,'Sello de entrega'],
['La Estrella Polar','Metagross','La región vuelve a brillar. Si has llegado directamente hoy, los demás investigadores ya reunieron lo necesario. Solo falta autorizar la entrega. El regalo no depende de tus puntos ni de tu racha.','¿Autorizamos la entrega especial?',['¡Adelante, Delibird!'],0,100,'Estrella Polar'],
['El día después','Snorlax','La región celebra. Sobran 12 galletas; tres exploradores quieren la misma cantidad y Delibird guarda la mitad para mañana.','¿Cuántas recibe cada explorador?',['2','3','4'],0,25],
['Ecos de la estrella','Rotom','Dos balizas emiten pulsos cada 6 y 8 segundos. Acaban de coincidir.','¿Cuándo vuelven a coincidir?',['14 s','24 s','48 s'],1,50],
['Otro mes de aventura','Metagross','El archivo de la tripulación conserva una fecha muy especial: 27 de septiembre de 2023. Hoy celebramos otro mes de aventura.','¿Qué número identifica el día de nuestra fecha?',['23','27','29'],1,25,'Recuerdo de invierno'],
['El visitante misterioso','Delibird','Un visitante dejó una pista: en tercera generación, un tipo era inmune al veneno como ataque por su tipo.','¿Cuál?',['Acero','Hielo','Psíquico'],0,50],
['Una nueva coordenada','Porygon','La coordenada parte de (2, -1), suma (3, 4) y después resta (1, 2).','¿Dónde está la señal?',['(4, 1)','(6, 5)','(4, 3)'],0,50],
['El mensaje del futuro','Alakazam','La clave es el siguiente término de 2, 6, 12, 20, 30. Cada término es n(n+1).','¿Cuál es la clave?',['36','40','42'],2,50],
['La última noche del año','Metagross','La estrella vuelve a casa. El archivo de enero está vacío por ahora, pero nuestras aventuras no han terminado.','¿Guardamos las coordenadas para la próxima expedición?',['¡Continuemos!'],0,100,'Brújula del nuevo año']
];
export const seasons=[{id:'christmas-2026',title:'Operación Estrella Polar',start:'2026-12-01',end:'2026-12-31',requiresPrologue:true,chapters:rows.map(([title,speaker,text,question,choices,answer,reward,item],i)=>({id:`polar-2026-${i+1}`,date:`2026-12-${String(i+1).padStart(2,'0')}`,title,speaker,text,question,choices,answer,reward,item}))}];
export const dailyChapters=seasons.flatMap(s=>s.chapters.map(c=>({...c,season:s.id,requiresPrologue:s.requiresPrologue})));
export const christmasChapters=dailyChapters.filter(c=>c.season==='christmas-2026'&&c.date<='2026-12-24');
export const epilogueChapters=dailyChapters.filter(c=>c.season==='christmas-2026'&&c.date>'2026-12-24');
export const epilogueUnlocked=s=>christmasChapters.every(c=>s.adventure.dailyCompleted?.includes(c.id));
export const isEpilogue=c=>c.season==='christmas-2026'&&c.date>'2026-12-24';
export const streakRewards=[5,10,20,30,40,50];
export const prologueDone=s=>chapters.every(c=>s.adventure.completed.includes(c.id));
export const christmasActive=(s,today)=>prologueDone(s)&&today>=seasons[0].start&&today<=seasons[0].end;
export const finaleMessage='¡Entrega especial para el entrenador Luis! Remitente: Sarah. Tu regalo está fuera de esta pantalla. Feliz Navidad, entrenador.';
