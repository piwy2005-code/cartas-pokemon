import {transact} from './economy.js';
export const normalize=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/[^\p{L}\p{N}]+/gu,' ').trim();
export function matches(answer,title){const a=normalize(answer);return !!a&&[title,title.replace(/\s*\(.*?\)/g,'').replace(/\s+-\s+.*$/,'')].some(t=>normalize(t)===a)}
export const progress=(s,key)=>s.music?.[key]??{points:1000,seconds:5,hints:[],solved:false};
export function musicAction(s,key,action,value){const p=progress(s,key);if(p.solved)return s;let n={...p};if(action==='hint'){if(value==='audio'){if(p.seconds>=30||hintCount(p)>=3)return s;n.seconds+=5;n.points-=100;}else{const cost={year:50,duration:50,album:150,initials:150,artist:200,cover:200}[value];if(!cost||hintCount(p)>=3||p.hints.includes(value))return s;n.hints=[...p.hints,value];n.points-=cost;}}else if(action==='wrong')n.points-=100;else if(action==='solve')n.solved=true;else throw Error('Acción inválida');n.points=Math.max(0,n.points);return {...s,music:{...s.music,[key]:n}};}
export function payMusic(s,id,points){return transact(s,{id:'music-round:'+id,amount:Math.floor(points/25),label:'Chatot Music Arcade',kind:'game'});}

export function randomHint(p,allowed,random=Math.random){const pool=allowed.filter(k=>k==='audio'?p.seconds<30:!p.hints.includes(k));return hintCount(p)>=3||!pool.length?null:pool[Math.floor(random()*pool.length)];}
export function suggestions(titles,query){const q=normalize(query);return q?[...new Set(titles)].filter(t=>normalize(t).startsWith(q)).sort((a,b)=>a.localeCompare(b,"es")).slice(0,5):[];}

export const hintCount=p=>p.hints.length+Math.max(0,(p.seconds-5)/5);
