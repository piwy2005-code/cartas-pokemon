import {getGame} from './catalog.js';
export const MODES=Object.fromEntries(getGame('rhythm').levels.map(l=>[l.id,l]));
export function makeChart(mode,seed=Math.floor(Math.random()*4294967296)){const {bpm,beats,lanes=4}=MODES[mode];const step=60/bpm;let x=seed>>>0,previous=-1,run=0;const notes=Array.from({length:beats},(_,i)=>{x=(Math.imul(1664525,x)+1013904223)>>>0;let lane=(x>>>16)%lanes;if(lane===previous&&run>=2)lane=(lane+1+((x>>>24)%(lanes-1)))%lanes;run=lane===previous?run+1:1;previous=lane;return {time:2+i*step*(mode==='chaos'?1-i/beats*.3:1),lane};});return lanes>4?notes.flatMap((n,i)=>i%7===3?[n,{...n,lane:(n.lane+2)%lanes}]:[n]):notes;}
export function judge(delta){const d=Math.abs(delta);return d<=.075?'perfect':d<=.14?'good':d<=.22?'ok':null;}
export const POINTS={perfect:100,good:70,ok:40,miss:0};
export function result(hits,total){const score=hits.reduce((s,h)=>s+POINTS[h],0);return {score:Math.round(score/(total*100)*10000),accuracy:Math.round(score/(total*100)*100),passed:score>=total*100*.45};}
