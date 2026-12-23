import {testing} from './testFlags.js';
export const releases=[['voltorb','Voltorb Minefield',200,40,'2026-12-22'],['ditto','Ditto Memory',150,30,'2026-12-29'],['rotom','Rotom Circuit',250,50,'2027-01-05'],['snorlax','Snorlax Stack',200,40,'2027-01-12'],['rayquaza','Rayquaza Sky Run',300,60,'2027-01-19'],['alakazam','Alakazam Challenge',250,50,'2027-01-26']];
export const installed=['voltorb','ditto','rotom'];
export const releaseTime=r=>Date.parse(r[4]+'T06:00:00Z');
export function releaseOpen(id,now=Date.now(),bypass=testing()&&new URLSearchParams(location.search).get('releaseGate')!=='1'){const r=releases.find(x=>x[0]===id);return !!r&&installed.includes(id)&&(bypass||now>=releaseTime(r));}
export const vacationReward=r=>['A distancia','Al regresar'].includes(r.category);
export const vacationOpen=(now=Date.now(),bypass=testing()&&new URLSearchParams(location.search).get('releaseGate')!=='1')=>bypass||now>=Date.parse('2027-01-10T06:00:00Z');

export const testingReleaseNow=()=>testing()&&new URLSearchParams(location.search).get("releaseGate")==="1"?Date.parse(new URLSearchParams(location.search).get("festivalDate")):Date.now();
