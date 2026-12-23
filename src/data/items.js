export const items=[
{id:'potion',game:'sudoku',name:'Poción lógica',symbol:'♥',price:15,limit:3,desc:'Recupera una vida. Máximo 3 vidas simultáneas.'},
{id:'scanner',game:'sudoku',name:'Escáner Porygon',symbol:'⌕',price:25,limit:2,desc:'Resuelve la casilla seleccionada.'},
{id:'shield',game:'sudoku',name:'Escudo de datos',symbol:'⬡',price:20,limit:1,desc:'Protege del próximo error.'},
{id:'timer',game:'sudoku',name:'Dilatador temporal',symbol:'⌛',price:15,limit:1,desc:'Excluye hasta 60 segundos del cronómetro.'},
{id:'slow',game:'rhythm',name:'Campo de dilatación',symbol:'◷',price:25,limit:1,desc:'Tempo y notas al 70% durante 10 segundos.'},
{id:'precision',game:'rhythm',name:'Amplificador de precisión',symbol:'♫',price:30,limit:1,desc:'Ventanas de acierto 50% mayores durante 10 segundos.'},
{id:'combo-shield',game:'rhythm',name:'Protector de combo',symbol:'⚡',price:20,limit:1,desc:'Conserva el combo ante el próximo fallo.'},
{id:'pulse',game:'rhythm',name:'Pulso de energía',symbol:'▣',price:15,limit:1,desc:'Recupera el último combo perdido.'}
];
export const getItem=id=>items.find(x=>x.id===id);

items.push({id:'mine-scan',game:'voltorb',name:'Radar seguro',price:25,limit:2,desc:'Descubre una casilla segura.'},{id:'ditto-pair',game:'ditto',name:'Eco gemelo',price:25,limit:2,desc:'Encuentra una pareja.'},{id:'rotom-turn',game:'rotom',name:'Pulso Rotom',price:15,limit:2,desc:'Gira una pieza desconectada.'});
