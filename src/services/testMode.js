import {INITIAL,transact} from './economy.js';
import {chapters} from '../data/story.js';
import {christmasChapters} from '../data/seasons.js';
import {items} from '../data/items.js';
import {buyItem} from './items.js';
import {unlockGame} from './festival.js';
export function testSeed(){let s=structuredClone(INITIAL);s=transact(s,{id:'test:coins',amount:1000000,label:'Saldo de prueba',kind:'gift'});s.diamondTransactions=[{id:'test:diamonds',amount:1000000,label:'Saldo de prueba',date:new Date().toISOString()}];s.adventure={completed:chapters.map(c=>c.id),secrets:[],dailyCompleted:christmasChapters.slice(0,23).map(c=>c.id),streakDays:[]};s=unlockGame(s,'chatot',['chatot']);for(const item of items)for(let i=0;i<10;i++)s=buyItem(s,item.id,`test:${item.id}:${i}`);return s;}

import pairs from "../data/soulmatePairs.js";
import {musicAction} from "./music.js";
export function simulateProgress(s,kind){if(kind==="perfect"||kind==="assisted"){const key="rhythm:normal"+(kind==="assisted"?":assisted":"");return {...s,records:{...s.records,[key]:10000}}}if(kind==="played")return {...s,played:{...s.played,"sudoku:normal":(s.played["sudoku:normal"]??0)+5}};if(kind==="shared"){const pair=Object.entries(pairs).find(([a,b])=>!s.music?.["sarah:song:"+a]?.perfect||!b.some(id=>s.music?.["song:"+id]?.perfect));if(!pair)return s;let next=s;for(const key of ["sarah:song:"+pair[0],"song:"+pair[1][0]]){if(next.music?.[key]?.perfect)continue;if(next.music?.[key]?.solved)next=musicAction(next,key,"retry");next=musicAction(next,key,"solve");}return next;}return s;}
