import {releases,releaseOpen,testingReleaseNow} from './releases.js';
import {testDate} from './testFlags.js';
import {transact} from './economy.js';
export const END=Date.parse('2026-12-26T06:00:00Z');
export const START=Date.parse('2026-12-19T06:00:00Z');
export function festivalNow(){const simulated=testDate();if(simulated)return +simulated;if(import.meta.env?.DEV){const d=new URLSearchParams(location.search).get('festivalDate');if(d&&Number.isFinite(Date.parse(d)))return Date.parse(d);}return Date.now();}
export const festivalOpen=(now=festivalNow())=>now>=START&&now<END;
export const offersOpen=(now=festivalNow())=>now>=Date.parse('2026-12-01T06:00:00Z')&&now<END;
export const futureGames=[['chatot','Chatot Music Quiz',150],['voltorb','Voltorb Minefield',200],['ditto','Ditto Memory',150],['rotom','Rotom Circuit',250],['snorlax','Snorlax Stack',200],['rayquaza','Rayquaza Sky Run',300],['alakazam','Alakazam Challenge',250]];
export function unlockGame(s,id,available=[],now=testingReleaseNow(),bypass=undefined){const g=futureGames.find(g=>g[0]===id);if(!g||!available.includes(id))throw Error('Juego no disponible');if(unlocked(s,id))return s;const r=releases.find(x=>x[0]===id);if(r&&!releaseOpen(id,now,bypass))throw Error('Lanzamiento pendiente');const gems=(s.diamondTransactions??[]).reduce((a,t)=>a+t.amount,0);if(r&&gems<r[3])throw Error('Diamantes insuficientes');const next=transact(s,{id:`unlock:${id}`,amount:-g[2],label:`Desbloqueo: ${g[1]}`,kind:'unlock'});return r?{...next,diamondTransactions:[...(s.diamondTransactions??[]),{id:`unlock:${id}`,amount:-r[3],label:`Desbloqueo: ${g[1]}`,date:new Date().toISOString()}]}:next;}
export const unlocked=(s,id)=>s.transactions.some(t=>t.id===`unlock:${id}`);
export const goals=[{id:'first',name:'Primer reparto',target:1,metric:'games',reward:15},{id:'three',name:'Tres expediciones',target:3,metric:'games',reward:30},{id:'ten',name:'Veterano polar',target:10,metric:'games',reward:60},{id:'score',name:'Regalos recuperados',target:300,metric:'score',reward:30},{id:'master',name:'Delibird maestro',target:800,metric:'score',reward:60},{id:'perfect',name:'Entrega legendaria',target:1000,metric:'score',reward:80}];
export const goalProgress=(s,g)=>g.metric==='games'?Object.entries(s.played).filter(([k])=>k.startsWith('delibird:')).reduce((a,[,v])=>a+v,0):Math.max(0,...Object.entries(s.records).filter(([k])=>k.startsWith('delibird:')).map(([,v])=>v));
export function claimFestival(s,id,now=festivalNow()){const g=goals.find(g=>g.id===id);if(!festivalOpen(now)||!g||goalProgress(s,g)<g.target)throw Error('Logro bloqueado');return transact(s,{id:`festival:2026:${id}`,amount:g.reward,label:g.name,kind:'achievement'});}
