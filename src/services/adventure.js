import {chapters,achievements} from '../data/story.js';
import {transact,RULES} from './economy.js';
export const emptyAdventure=()=>({completed:[],secrets:[]});
export function completeChapter(s,id,choice){const i=chapters.findIndex(c=>c.id===id);if(i<0||chapters[i].answer!==choice||!chapters.slice(0,i).every(c=>s.adventure.completed.includes(c.id)))throw Error('Respuesta incorrecta o capítulo bloqueado');if(s.adventure.completed.includes(id))return s;return {...s,adventure:{...s.adventure,completed:[...s.adventure.completed,id]}};}
export function discover(s){if(!s.adventure.completed.includes('vault'))throw Error('Secreto bloqueado');if(s.adventure.secrets.includes('vault-secret'))return s;const next=transact(s,{id:'secret:vault-secret',amount:RULES.secret,label:'Secreto de la cámara',kind:'secret'});return {...next,adventure:{...s.adventure,secrets:[...s.adventure.secrets,'vault-secret']}};}
export function claimAchievement(s,id){const a=achievements.find(a=>a.id===id);if(!a||!a.test(s))throw Error('Logro bloqueado');return transact(s,{id:'achievement:'+id,amount:RULES.achievement,label:a.name,kind:'achievement'});}
export function addIdea(s,idea){const title=idea.title.trim(),note=idea.note.trim();if(!title||title.length>100||note.length>500||!['Casa','Salida','Comida','Otra'].includes(idea.category)||s.ideas.some(x=>x.id===idea.id))throw Error('Idea inválida');return {...s,ideas:[...s.ideas,{id:idea.id,title,note,category:idea.category}]};}
export function removeIdea(s,id){return {...s,ideas:s.ideas.filter(x=>x.id!==id)};}
