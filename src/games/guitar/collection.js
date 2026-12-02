import {songs} from './engine.js';

export const collection=songs.map(({id,title,artist,difficulty,hints,bpm,capo})=>({id,title,artist,difficulty,hints,bpm,capo}));

export function optionsFor(id,random=Math.random){
  const target=collection.find(s=>s.id===id);
  if(!target)throw Error('Canción desconocida');
  const shuffle=a=>{
    const copy=[...a];
    for(let i=copy.length-1;i>0;i--){
      const j=Math.floor(random()*(i+1));
      [copy[i],copy[j]]=[copy[j],copy[i]];
    }
    return copy;
  };
  return shuffle([target,...shuffle(collection.filter(s=>s.id!==id)).slice(0,3)]);
}

export function recognitionScore(correct,hints,played=false){
  return played?Math.max(0,600+(correct?400:0)-Math.min(3,Math.max(0,hints))*100):0;
}
