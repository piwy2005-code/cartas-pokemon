import React from 'react';
import {END,festivalNow,festivalOpen,offersOpen,goals,goalProgress} from '../services/festival.js';
import {useGame} from '../context/GameContext.jsx';
export function useFestivalClock(){const [now,setNow]=React.useState(festivalNow);React.useEffect(()=>{const t=setInterval(()=>setNow(festivalNow()),1000);return()=>clearInterval(t)},[]);return now;}
export function Countdown({now}){const n=Math.max(0,Math.ceil((END-now)/1000));return <span className="festival-clock" aria-label="Tiempo restante">{Math.floor(n/86400)}d {String(Math.floor(n/3600)%24).padStart(2,'0')}h {String(Math.floor(n/60)%60).padStart(2,'0')}m {String(n%60).padStart(2,'0')}s</span>}
export function DelibirdSprite(){return <svg viewBox="0 0 40 40" width="76" role="img" aria-label="Delibird" shapeRendering="crispEdges"><path fill="#542a38" d="M17 1h4v5h5v4h4v7h4v9h-4v7h-6v4h-8v-4H8v-4H2V17h5v-5h6V6h4z"/><path fill="#d94351" d="M17 3h3v6h6v4h3v8h4v4h-5v8H15v-4H9V17h5V9h3z"/><path fill="#fff5e8" d="M16 9h5v3h5v7h-4v5h-8v-4h-3v-7h5zM5 18h5v5h4v7H5v-3H3v-6h2zM17 25h7v5h-7z"/><path fill="#233043" d="M15 15h3v3h-3zM23 15h3v3h-3z"/><path fill="#f2b64e" d="M18 18h5v3h-5zM12 33h7v3h-9v-2zM23 33h7v3h-9v-2z"/><path fill="#f8e8d8" d="M28 21h5v5h-5z"/></svg>}
export function FestivalBanner(){const now=useFestivalClock();if(!festivalOpen(now))return null;return <section className="panel festival-banner"><DelibirdSprite/><div><p className="eyebrow">EVENTO LIMITADO</p><h2>Operación: Regalos Perdidos</h2><p>Recupera regalos con Delibird. Caja de 5000 ₱ + 1000 💎, regalos navideños y juego disponibles hasta el 25 de diciembre.</p><Countdown now={now}/></div></section>}
export function FestivalGoals(){
  const {state,claimFestival}=useGame();
  const now=useFestivalClock();
  const [active,setActive]=React.useState(null);
  const icons=['◆','❄','★','▣','✦','♛'];
  return <section className="panel festival-goals"><h2>Misiones y logros de Delibird</h2>
    {goals.map((g,i)=>{const p=Math.min(goalProgress(state,g),g.target),claimed=state.transactions.some(t=>t.id===`festival:2026:${g.id}`),ready=!claimed&&p>=g.target&&festivalOpen(now),open=active===g.id;
      return <div className="festival-goal" key={g.id}>
        <span className="goal-icon" aria-hidden="true">{icons[i]}</span>
        <div className="goal-info"><button type="button" className="goal-title" aria-expanded={open} aria-controls={`goal-${g.id}`} onClick={()=>setActive(open?null:g.id)}>{g.name}</button>
          <div className="goal-meta"><small>{p}/{g.target}</small><small>+{g.reward} ₱</small></div>
          <progress value={p} max={g.target} aria-label={`Progreso: ${g.name}`}/>
        </div>
        <div className="goal-action">{claimed?<span aria-label="Reclamado" title="Reclamado">✓</span>:ready?<button type="button" onClick={()=>claimFestival(g.id)}>RECLAMAR</button>:<span role="img" aria-label="Bloqueado" title="Bloqueado">🔒</span>}</div>
        <div className="goal-description" id={`goal-${g.id}`} hidden={!open}>{g.metric==='games'?`Completa ${g.target} ${g.target===1?'partida':'partidas'} de Delibird.`:`Consigue ${g.target} puntos en una partida.`}</div>
      </div>})}
  </section>
}
