import {musicAliases} from '../data/musicAliases.js';
import {validateGuitar} from './guitarProgress.js';
import {validateCalendar} from './calendar.js';
import {validateItems} from './items.js';
import {chapters} from '../data/story.js';
import {INITIAL,balance} from './economy.js';
export const KEY='trainer-pass:save:v1';
export function validate(s){
 if(!s||s.version!==1||!Array.isArray(s.transactions)||!s.records||!s.played) throw new Error('Partida incompatible');
 const diamonds=s.diamondTransactions??[];if(!Array.isArray(diamonds)||new Set(diamonds.map(t=>t?.id)).size!==diamonds.length||diamonds.some(t=>!t||typeof t.id!=="string"||!Number.isSafeInteger(t.amount)||!Number.isFinite(Date.parse(t.date))))throw Error("Diamantes inválidos");
 let diamondTotal=0;for(const t of diamonds){diamondTotal+=t.amount;if(!Number.isSafeInteger(diamondTotal)||diamondTotal<0)throw Error("Saldo de diamantes inválido");}
 const ids=new Set();let total=0;
 for(const t of s.transactions){if(!t||typeof t.id!=='string'||!t.id||ids.has(t.id)||!Number.isSafeInteger(t.amount)||(t.amount===0&&t.kind!=='game')||typeof t.label!=='string'||typeof t.kind!=='string'||typeof t.date!=='string'||!Number.isFinite(Date.parse(t.date)))throw new Error('Historial inválido');ids.add(t.id);total+=t.amount;if(!Number.isSafeInteger(total)||total<0)throw new Error('Saldo inválido');}
 for(const obj of [s.records,s.played]){if(typeof obj!=='object'||Array.isArray(obj)||Object.keys(obj).some(k=>! /^[a-z][a-z0-9-]*(?::[a-z][a-z0-9-]*)?(?::assisted)?$/.test(k))||Object.values(obj).some(v=>!Number.isSafeInteger(v)||v<0))throw new Error('Estadísticas inválidas');}
 const redemptions=s.redemptions??[];
 if(!Array.isArray(redemptions))throw Error('Canjes inválidos');
 const seen=new Set();for(const r of redemptions){if(!r||typeof r.id!=='string'||seen.has(r.id)||typeof r.name!=='string'||typeof r.rewardId!=='string'||!Number.isSafeInteger(r.price)||r.price<=0||!['pending','used','cancelled'].includes(r.status)||!Number.isFinite(Date.parse(r.date))||!s.transactions.some(t=>t.id===`redeem:${r.id}`&&t.amount===-r.price)|| (r.status==='cancelled')!==s.transactions.some(t=>t.id===`refund:${r.id}`&&t.amount===r.price))throw Error('Canje inválido');if(!Number.isSafeInteger(r.diamonds??0)||(r.diamonds??0)<0||(r.diamonds>0&&(!diamonds.some(t=>t.id===`redeem:${r.id}`&&t.amount===-r.diamonds)||(r.status==='cancelled')!==diamonds.some(t=>t.id===`refund:${r.id}`&&t.amount===r.diamonds))))throw Error("Canje de diamantes inválido");seen.add(r.id);}
 const adventure=s.adventure??{completed:[],secrets:[]},ideas=s.ideas??[];
 for(const list of [adventure.completed,adventure.secrets])if(!Array.isArray(list)||list.some(x=>typeof x!=='string'||!x)||new Set(list).size!==list.length)throw Error('Aventura inválida');
 if(adventure.completed.some((id,i)=>chapters[i]?.id!==id)||adventure.secrets.some(id=>id!=='vault-secret')||(adventure.secrets.length&&(!adventure.completed.includes('vault')||!s.transactions.some(t=>t.id==='secret:vault-secret'&&t.amount===100))))throw Error('Progreso narrativo inválido');
 if(!Array.isArray(ideas)||new Set(ideas.map(x=>x?.id)).size!==ideas.length||ideas.some(x=>!x||typeof x.id!=='string'||!x.id||typeof x.title!=='string'||!x.title.trim()||x.title.length>100||typeof x.note!=='string'||x.note.length>500||!['Casa','Salida','Comida','Otra'].includes(x.category)))throw Error('Ideas inválidas');
 validateGuitar(s);
 const music={...s.music};for(const [oldId,newId] of Object.entries(musicAliases)){for(const mode of ["song","survival","cover","artist","trivia","timeline"]){const old=music[mode+":"+oldId],key=mode+":"+newId;if(!old)continue;const cur=music[key];music[key]=cur?{points:Math.min(cur.points,old.points),seconds:Math.max(cur.seconds,old.seconds),hints:[...new Set([...cur.hints,...old.hints])],solved:cur.solved||old.solved}:old;delete music[mode+":"+oldId];}}
 return {...s,...(s.music?{music}:{}),redemptions,adventure:validateCalendar(adventure),ideas,...validateItems(s)};
}
export function load(storage){try{const raw=storage.getItem(KEY);return {state:raw?validate(JSON.parse(raw)):structuredClone(INITIAL),error:''};}catch{return {state:structuredClone(INITIAL),error:'No se pudo leer la partida. El guardado está bloqueado para proteger los datos existentes.'};}}
export function save(storage,state){storage.setItem(KEY,JSON.stringify(validate(state)));}
