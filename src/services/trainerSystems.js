import {validate} from './storage.js';
import {balance} from './economy.js';
export const BACKUP='trainer-pass:backup:v1';
export function backupBeforeReplace(storage,next,key){const encoded=JSON.stringify(validate(next));const old=storage.getItem(key);if(old){try{validate(JSON.parse(old));storage.setItem(BACKUP,old)}catch(e){if(e.name==='QuotaExceededError')throw e;}}storage.setItem(key,encoded);}
export function savings(s,rewards){const r=rewards.find(r=>r.id===s.savingsGoal);return r?{...r,saved:Math.min(balance(s),r.price),remaining:Math.max(0,r.price-balance(s))}:null;}
export function selectSavings(s,id,rewards){if(id!==null&&!rewards.some(r=>r.id===id&&r.category!=='Navidad'))throw Error('Objetivo inválido');return {...s,savingsGoal:id};}
