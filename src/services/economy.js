import {vacationOpen,vacationReward,releases,testingReleaseNow} from './releases.js';
import {festivalOpen,offersOpen} from "./festival.js";
import {getGame,getLevel} from '../games/catalog.js';
import {christmasActive} from '../data/seasons.js';
import {rewards} from '../data/rewards.js';
export const RULES=Object.freeze({record:30,secret:100,achievement:150});
export const INITIAL={version:1,transactions:[],records:{},played:{},redemptions:[],adventure:{completed:[],secrets:[]},ideas:[],itemPurchases:[],itemUses:[]};
export const balance=s=>s.transactions.reduce((sum,t)=>sum+t.amount,0);
export function transact(state,{id,amount,label,kind,date=new Date().toISOString()}){
 if(typeof id!=='string'||!id||!Number.isSafeInteger(amount)||(amount===0&&kind!=='game')||typeof label!=='string'||!label||typeof kind!=='string')throw Error('Transacción inválida');
 if(state.transactions.some(t=>t.id===id))return state;
 if(!Number.isSafeInteger(balance(state)+amount)||balance(state)+amount<0)throw Error('Saldo insuficiente o inválido');
 return {...state,transactions:[...state.transactions,{id,amount,label,kind,date}]};
}
// Shared proportional payout. Only the game catalog sets the maximum.
export function proportionalReward(level,score){
 if(!Number.isSafeInteger(score)||score<0||!Number.isSafeInteger(level.maxScore)||level.maxScore<=0||score>level.maxScore||!Number.isSafeInteger(level.reward)||level.reward<0)throw Error('Puntuación inválida');
 return Number(BigInt(level.reward)*BigInt(score)/BigInt(level.maxScore));
}
export function finishGame(state,{game,level,id,score,metrics={}}){
 if(releases.some(r=>r[0]===game)&&!state.transactions.some(t=>t.id===`unlock:${game}`))throw Error('Máquina bloqueada');
 if(game==='delibird'&&!festivalOpen())throw Error("Evento finalizado");
 const g=getGame(game),l=getLevel(game,level);
 if(!g||!l||typeof id!=='string'||!id||!Number.isSafeInteger(score)||score<0)throw Error('Resultado inválido');
 const key=`game:${game}:${id}`,assisted=(state.itemUses??[]).some(u=>u.game===game&&u.session===id),stat=`${game}:${level}${assisted?":assisted":""}`;
 if(state.transactions.some(t=>t.id===key))return state;
 const reward=game==='delibird'&&level==='infinite'?proportionalReward({...l,maxScore:1000},Math.min(score,1000)):proportionalReward(l,score),passed=score/l.maxScore>=(g.minPassRatio??0);
 let next=transact(state,{id:key,amount:reward,label:`${g.name} · ${l.name}`,kind:'game'});
 if(!passed)return next;
 const previous=state.records[stat];
 if(previous!==undefined&&score>previous)next=transact(next,{id:`record:${game}:${id}`,amount:RULES.record,label:`Récord: ${g.name} · ${l.name}`,kind:'record'});
 const bonus=!assisted&&g.bonuses?.find(b=>Number.isFinite(metrics[b.metric])&&(b.equals!==undefined?metrics[b.metric]===b.equals:metrics[b.metric]>=b.min));
 if(bonus)next=transact(next,{id:`bonus:${game}:${id}`,amount:bonus.amount,label:bonus.label,kind:'bonus'});
 const extra={};if(game==='rhythm'){for(const metric of ['combo','notes']){const value=metrics[metric];const k=`rhythm-${metric}:${level}${assisted?':assisted':''}`;if(Number.isSafeInteger(value)&&value>=0)extra[k]=Math.max(state.records[k]??0,value);}}
 return {...next,sessionXP:{...state.sessionXP,[`${game}:${id}`]:10},records:{...state.records,...extra,[stat]:Math.max(previous??0,score)},played:{...state.played,[stat]:(state.played[stat]??0)+1}};
}
export const diamondBalance=s=>(s.diamondTransactions??[]).reduce((a,t)=>a+t.amount,0);
function diamondMove(s,id,amount,label,date){if(!amount)return s;if(diamondBalance(s)+amount<0)throw Error("Diamantes insuficientes");return {...s,diamondTransactions:[...(s.diamondTransactions??[]),{id,amount,label,date}]};}
export function redeem(state,rewardId,id){
 const r=rewards.find(r=>r.id===rewardId);if(!r||(vacationReward(r)&&!vacationOpen(testingReleaseNow()))||(r.category==='Navidad'&&(!offersOpen()||!christmasActive(state,'2026-12-25')))||typeof id!=='string'||!id)throw Error('Canje inválido');
 const key=`redeem:${id}`;if(state.transactions.some(t=>t.id===key))return state;
 const date=new Date().toISOString();const next=diamondMove(transact(state,{id:key,amount:-r.price,label:`Canje: ${r.name}`,kind:'redeem',date}),key,-r.diamonds,`Canje: ${r.name}`,date);
 return {...next,redemptions:[...(state.redemptions??[]),{id,rewardId,name:r.name,price:r.price,diamonds:r.diamonds,date,status:'pending'}]};
}
export function resolveReward(state,id,status){
 if(!['used','cancelled'].includes(status))throw Error('Estado inválido');
 const r=state.redemptions.find(r=>r.id===id);if(!r||r.status!=='pending')return state;
 const next=status==='cancelled'?diamondMove(transact(state,{id:`refund:${id}`,amount:r.price,label:`Reembolso: ${r.name}`,kind:'refund'}),`refund:${id}`,r.diamonds??0,`Reembolso: ${r.name}`,new Date().toISOString()):state;
 return {...next,redemptions:state.redemptions.map(x=>x.id===id?{...x,status,resolvedAt:new Date().toISOString()}:x)};
}
