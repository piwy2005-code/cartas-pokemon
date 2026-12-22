import {INITIAL,transact} from './economy.js';
import {chapters} from '../data/story.js';
import {christmasChapters} from '../data/seasons.js';
import {items} from '../data/items.js';
import {buyItem} from './items.js';
import {unlockGame} from './festival.js';
export function testSeed(){let s=structuredClone(INITIAL);s=transact(s,{id:'test:coins',amount:1000000,label:'Saldo de prueba',kind:'gift'});s.diamondTransactions=[{id:'test:diamonds',amount:1000000,label:'Saldo de prueba',date:new Date().toISOString()}];s.adventure={completed:chapters.map(c=>c.id),secrets:[],dailyCompleted:christmasChapters.slice(0,23).map(c=>c.id),streakDays:[]};s=unlockGame(s,'chatot',['chatot']);for(const item of items)for(let i=0;i<10;i++)s=buyItem(s,item.id,`test:${item.id}:${i}`);return s;}
