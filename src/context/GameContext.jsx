import {backupBeforeReplace,selectSavings,BACKUP} from '../services/trainerSystems.js';
import {rewards} from '../data/rewards.js';
import {simulateProgress} from "../services/testMode.js";
import {claimProgress,claimMission} from '../services/progression.js';
import {validateWorld} from '../services/expedition.js';
import {testing,gameStorage} from '../services/testFlags.js';
import {testSeed} from '../services/testMode.js';
import {advanceFinale} from '../services/polarFinale.js';
import {dayKey} from '../services/calendar.js';
import {musicAction,payMusic} from '../services/music.js';
import {unlockGame} from '../services/festival.js';
import {claimFestival} from "../services/festival.js";
import {guitarAction} from '../services/guitarProgress.js';
import {completeDaily} from '../services/calendar.js';
import {buyItem,useItem} from '../services/items.js';
import React,{createContext,useContext,useState,useEffect,useRef} from 'react';
import {load,save,KEY,validate} from '../services/storage.js';
import {balance,transact,finishGame,redeem,resolveReward,INITIAL} from '../services/economy.js';
import {completeChapter,discover,claimAchievement,addIdea,removeIdea} from '../services/adventure.js';
const Context=createContext(null);
export function GameProvider({children}){
 const [initial]=useState(()=>{try{if(testing()&&!gameStorage().getItem(KEY))save(gameStorage(),testSeed());return load(gameStorage())}catch{return {state:structuredClone(INITIAL),error:'Almacenamiento no disponible.'}}});
 const [state,setState]=useState(initial.state);const [error,setError]=useState(initial.error);const ref=useRef(initial.state);
 useEffect(()=>{const listener=e=>{if(e.key===KEY||e.key===null){const result=load(gameStorage());ref.current=result.state;setState(result.state);setError(result.error)}};window.addEventListener('storage',listener);return()=>window.removeEventListener('storage',listener)},[]);
 function update(fn){if(error)return false;try{const latest=load(gameStorage());if(latest.error)throw new Error(latest.error);let next;try{next=fn(latest.state)}catch(e){return false}save(gameStorage(),next);ref.current=next;setState(next);return true}catch(e){setError(e.message||'No se pudo guardar.');return false}}
 function importProgress(raw){try{const next=validate(JSON.parse(raw));if(!testing()&&next.transactions.some(t=>t.id==='test:coins'))return false;backupBeforeReplace(gameStorage(),next,KEY);ref.current=next;setState(next);setError('');return true}catch{return false}}
 return <Context.Provider value={{state,setSavings:id=>update(s=>selectSavings(s,id,rewards)),restoreBackup:()=>{const raw=gameStorage().getItem(BACKUP);return raw?importProgress(raw):false},simulateProgress:kind=>testing()&&update(s=>simulateProgress(s,kind)),claimProgress:id=>update(s=>claimProgress(s,id)),claimMission:id=>update(s=>claimMission(s,id)),saveWorld:w=>update(s=>({...s,adventure:{...s.adventure,expedition:validateWorld(w)}})),advanceFinale:(step,choice)=>update(s=>advanceFinale(s,step,choice,dayKey())),unlock:id=>update(s=>unlockGame(s,id,["chatot","voltorb","ditto","rotom"])),musicUpdate:(key,action,value)=>update(s=>musicAction(s,key,action,value)),musicPay:(id,points,profile)=>update(s=>payMusic(s,id,points,profile)),importProgress,claimFestival:id=>update(s=>claimFestival(s,id)),guitarAction:(id,action,answer)=>update(s=>guitarAction(s,id,action,answer)),completeDaily:(id,choice)=>update(s=>completeDaily(s,id,choice)),buyItem:(item,id)=>update(s=>buyItem(s,item,id)),useItem:request=>update(s=>useItem(s,request)),completeChapter:(id,choice)=>update(s=>completeChapter(s,id,choice)),discover:()=>update(discover),claimAchievement:id=>update(s=>claimAchievement(s,id)),addIdea:idea=>update(s=>addIdea(s,idea)),removeIdea:id=>update(s=>removeIdea(s,id)),balance:balance(state),error,awardWelcome:()=>update(s=>transact(s,{id:'welcome:v1',amount:100,label:'Regalo de bienvenida',kind:'gift'})),completeGame:r=>update(s=>finishGame(s,r)),redeemReward:(reward,id)=>update(s=>redeem(s,reward,id)),resolveReward:(id,status)=>update(s=>resolveReward(s,id,status))}}>{children}</Context.Provider>
}
export const useGame=()=>useContext(Context);
