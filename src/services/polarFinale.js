import {validateWorld} from './expedition.js';
export const finaleId='polar-2026-24';
export const fragments=[7,14,21].map(n=>`polar-2026-${n}`);
export const finaleSteps=[
 {title:'La última transmisión',text:'Metagross: la puerta del observatorio exige una autorización del Protocolo CERO.',choices:['Llave de datos','Credencial de acceso CERO','Bobina de fase'],answer:1},
 {title:'El sendero blanco',text:'La tormenta borró las marcas del mapa. Delibird dejó un instrumento para orientarte.',choices:['Brújula polar','Emblema de acero','Fragmento estelar I'],answer:0,requires:['polar-2026-3']},
 {title:'La baliza de Rotom',text:'Avanza dos pasos al norte, uno al este y uno al sur. ¿Dónde queda la torre?',choices:['Sureste','Noroeste','Noreste'],answer:2},
 {title:'El núcleo de Porygon',text:'Tres fragmentos deben sincronizarse. Dos ondas iguales llegan en fase. ¿Cuál es su amplitud total?',choices:['Cero','El doble','La mitad'],answer:1,requires:fragments},
 {title:'La entrega de Delibird',text:'El sello de entrega contiene la coordenada 27 + 9 + 2023. Selecciona el código.',choices:['2050','2069','2059'],answer:2,requires:['polar-2026-23']},
 {title:'El corazón de la estrella',text:'Todo está listo. Fusiona los tres fragmentos para restaurar la Estrella Polar. La credencial, brújula y sello permanecerán contigo.',choices:['Restaurar la Estrella Polar'],answer:0}
];
export function advanceFinale(s,step,choice,today){const a=s.adventure;if(a.dailyCompleted?.includes(finaleId))return s;if(today<'2026-12-24'||!a.completed.includes('protocol-zero')||step!==(a.polarStep??0)||!finaleSteps[step]||choice!==finaleSteps[step].answer||finaleSteps[step].requires?.some(id=>!a.dailyCompleted?.includes(id)))throw Error('Prueba bloqueada');return {...s,adventure:{...a,polarStep:step+1}};}
export function validateFinale(a){if(a.expedition!==undefined)validateWorld(a.expedition);const n=a.polarStep??0;if(!Number.isInteger(n)||n<0||n>finaleSteps.length||n>0&&!a.completed.includes('protocol-zero')||finaleSteps.slice(0,n).some(x=>x.requires?.some(id=>!a.dailyCompleted?.includes(id))))throw Error('Final polar inválido');return a;}
