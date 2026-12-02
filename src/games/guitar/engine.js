export const PPQ=480;
export const chords={
  G:[3,2,0,0,0,3],D:[-1,-1,0,2,3,2],Em:[0,2,2,0,0,0],C:[-1,3,2,0,1,0],Am:[-1,0,2,2,1,0],
  E:[0,2,2,1,0,0],A:[-1,0,2,2,2,0],Dm:[-1,-1,0,2,3,1],F:[1,3,3,2,1,1],Bm:[-1,2,4,4,3,2],
  B7:[-1,2,1,2,0,2],D7:[-1,-1,0,2,1,2],G7:[3,2,0,0,0,1],Cadd9:[-1,3,2,0,3,3],Dsus4:[-1,-1,0,2,3,3],
  Em7:[0,2,2,0,3,3],Asus4:[-1,0,2,2,3,0],Bb:[-1,1,3,3,3,1],F2:[-1,-1,3,0,1,1],Dm11:[-1,-1,0,0,1,1],
  'Bb11+':[-1,1,3,3,1,0]
};

export const chordFingers={
  G:[2,1,0,0,0,3],D:[0,0,0,1,3,2],Em:[0,2,3,0,0,0],C:[0,3,2,0,1,0],Am:[0,0,2,3,1,0],
  E:[0,2,3,1,0,0],A:[0,0,1,2,3,0],Dm:[0,0,0,2,3,1],F:[1,3,4,2,1,1],Bm:[0,1,3,4,2,1],
  B7:[0,2,1,3,0,4],D7:[0,0,0,2,1,3],G7:[3,2,0,0,0,1],Cadd9:[0,2,1,0,3,4],Dsus4:[0,0,0,1,2,3],
  Em7:[0,1,2,0,3,4],Asus4:[0,0,1,2,3,0],Bb:[0,1,3,4,2,1],F2:[0,0,3,0,1,2],Dm11:[0,0,0,0,1,2],
  'Bb11+':[0,1,3,4,2,0]
};

function expandMeasures(patterns){
  return patterns.flatMap(p=>Array.isArray(p)?p:[p]);
}

function makeChart({id,title,artist,bpm,difficulty='normal',capo=0,tuning='E A D G B E',progression,pattern,hints=[]}){
  const measure=PPQ*4;
  const measures=expandMeasures(progression);
  const strumPattern=Array.isArray(pattern)?pattern:['D','-','D','U','-','U','D','U'];
  return {
    id,title,artist,bpm,difficulty,timeSignature:[4,4],tuning,capo,ticksPerBeat:PPQ,
    end:measure*measures.length,
    chords:measures.map((chord,i)=>({tick:i*measure,chord})),
    strums:measures.flatMap((_,i)=>strumPattern.map((direction,j)=>({tick:i*measure+j*240,direction,accent:j===0}))),
    sections:[{name:'Fragmento',start:0,end:measure*measures.length}],
    hints
  };
}

export const songs=[
  makeChart({
    id:'zombie',title:'Zombie',artist:'The Cranberries',bpm:84,difficulty:'easy',
    progression:['Em','C','G','D','Em','C','G','D'],
    pattern:['D','-','D','-','D','-','D','-'],
    hints:['Rock alternativo de una banda irlandesa.','Se publicó en 1994 y es una canción de protesta.','El título alude a un muerto viviente.']
  }),
  makeChart({
    id:'lamento',title:'Lamento boliviano',artist:'Enanitos Verdes',bpm:108,difficulty:'easy',
    progression:['Em','C','G','D','Em','C','G','D'],
    pattern:['D','-','D','U','-','U','D','U'],
    hints:['Rock en español muy conocido.','La versión de Enanitos Verdes se publicó en 1994.','El título mezcla una emoción con una nacionalidad.']
  }),
  makeChart({
    id:'wonderwall',title:'Wonderwall',artist:'Oasis',bpm:87,difficulty:'normal',capo:2,
    progression:['Em7','G','Dsus4','Asus4','Em7','G','Dsus4','Asus4'],
    pattern:['D','D','U','U','D','U','D','U'],
    hints:['Britpop de los noventa.','La toca una banda inglesa formada por hermanos.','Se publicó en 1995.']
  }),
  makeChart({
    id:'espacio',title:'Espacio sideral',artist:'Jesse & Joy',bpm:92,difficulty:'normal',
    progression:['G','D','Em','Cadd9','G','D','Em','Cadd9'],
    pattern:['D','-','D','U','-','U','D','U'],
    hints:['La interpreta un dúo mexicano de hermanos.','El título evoca un viaje fuera de la Tierra.','Su adjetivo se relaciona con los astros.']
  }),
  makeChart({
    id:'teamo',title:'Te amo y más',artist:'Diego Luna',bpm:103,difficulty:'normal',
    progression:['F2','Dm11','Bb11+','C','F2','Dm11','Bb11+','C'],
    pattern:['P','-','P','-','P','-','P','-'],
    hints:['Pertenece a una película animada con una historia de amor.','Manolo la canta para María en El libro de la vida.','La banda sonora se publicó en 2014.']
  })
];

export function position(song,seconds){
  const tick=Math.max(0,Math.min(song.end,seconds*song.bpm/60*song.ticksPerBeat));
  const i=song.chords.findLastIndex(c=>c.tick<=tick);
  const next=song.chords[i+1];
  const measure=Math.min(Math.ceil(song.end/1920)-1,Math.floor(tick/1920));
  return {
    tick,
    current:song.chords[Math.max(0,i)].chord,
    next:next?.chord??null,
    remaining:Math.max(0,((next?.tick??song.end)-tick)/PPQ),
    measure,
    subdivision:Math.min(7,Math.floor((tick-measure*1920)/240)),
    beat:Math.floor(tick/PPQ)%4,
    progress:tick/song.end,
    done:tick>=song.end
  };
}

export function practiceScore(progress){
  return Math.floor(Math.max(0,Math.min(1,progress))*1000);
}
