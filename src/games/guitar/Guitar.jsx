import RewardTicket from "../../components/RewardTicket.jsx";
import React,{useState,useRef,useEffect,useMemo} from 'react';
import {useGame} from '../../context/GameContext.jsx';
import {getLevel} from '../catalog.js';
import {songs,chords,chordFingers,position} from './engine.js';
import './guitar.css';
import {entry,scoreFor,randomPending,HINT_PRICE,normalizeTitle} from '../../services/guitarProgress.js';
import ToxtricityPixel from '../../components/ToxtricityPixel.jsx';

const subdivisionLabels=['1','&','2','&','3','&','4','&'];
const iconFor={D:'↓',U:'↑',P:'♪','-':'·'};
const verbFor={D:'Rasgueo abajo',U:'Rasgueo arriba',P:'Punteo','-':'Pausa'};

function Diagram({name}){
  if(!name)return <div className="guitar-chord">—</div>;
  const frets=chords[name]||[];
  const fingers=chordFingers[name]||[];
  return (
    <div className="guitar-chord">
      <strong>{name}</strong>
      <svg viewBox="0 0 120 120" role="img" aria-label={`Acorde ${name}`}>
        <g stroke="currentColor" fill="none">
          {Array.from({length:6},(_,i)=><path key={i} d={`M${10+20*i} 20V110`}/>)}
          {Array.from({length:5},(_,i)=><path key={i} strokeWidth={i===0?3:1} d={`M10 ${20+i*22.5}H110`}/>)}
        </g>
        {frets.map((f,i)=>f>0?(
          <g key={i}>
            <circle cx={10+i*20} cy={20+(f-.5)*22.5} r="8" fill="#f4c95d"/>
            <text x={10+i*20} y={23+(f-.5)*22.5} textAnchor="middle" fontSize="10" fill="#171a2b">{fingers[i]||''}</text>
          </g>
        ):(<text key={i} x={10+i*20} y="14" textAnchor="middle" fill="currentColor" fontSize="12">{f===0?'○':'×'}</text>))}
      </svg>
    </div>
  );
}

export default function Guitar({onExit}){
  const {state,balance,guitarAction}=useGame();
  const [song,setSong]=useState(songs[0]);
  const [answer,setAnswer]=useState(''),[notice,setNotice]=useState('');
  const progress=entry(state,song.id);
  const [phase,setPhase]=useState('browse');
  const [elapsed,setElapsed]=useState(0);
  const [sound,setSound]=useState(true);
  const [speed,setSpeed]=useState(1);
  const [volume,setVolume]=useState(.08);
  const audio=useRef(null),run=useRef(null),frame=useRef(0),offset=useRef(0);
  const bpm=song.bpm*speed;
  const pos=position(song,elapsed*speed);
  const level=getLevel('guitar',song.difficulty);
  const duration=song.end/480*60/bpm;
  const uniqueChords=useMemo(()=>[...new Set(song.chords.map(c=>c.chord))],[song]);

  function stop(){
    cancelAnimationFrame(frame.current);
    run.current=null;
    if(audio.current){audio.current.close().catch(()=>{});audio.current=null;}
  }

  useEffect(()=>()=>{cancelAnimationFrame(frame.current);audio.current?.close().catch(()=>{})},[]);
  useEffect(()=>{
    const hide=()=>{if(document.hidden&&run.current){stop();setPhase('paused')}};
    document.addEventListener('visibilitychange',hide);
    return()=>document.removeEventListener('visibilitychange',hide);
  },[]);

  async function start(resume=false){
    stop();
    if(!resume){
      offset.current=-4*60/bpm;
      setElapsed(offset.current);
    }
    if(sound){
      try{const a=new (window.AudioContext||window.webkitAudioContext)();audio.current=a;await a.resume();}
      catch{audio.current=null;}
    }
    const a=audio.current;
    const clock=()=>a?a.currentTime:performance.now()/1000;
    const origin=clock()-offset.current;
    const token={};
    run.current=token;
    setPhase('playing');
    let nextBeat=Math.ceil(offset.current*bpm/60);
    function loop(){
      if(run.current!==token)return;
      const t=clock()-origin;
      offset.current=t;
      setElapsed(t);
      if(a){
        while(nextBeat*60/bpm<=t+.09){
          const when=origin+nextBeat*60/bpm;
          if(when>=a.currentTime-.01&&when<origin+duration){
            const osc=a.createOscillator(),gain=a.createGain();
            osc.frequency.value=nextBeat%4===0?1050:720;
            gain.gain.setValueAtTime(Math.max(.001,volume),Math.max(when,a.currentTime));
            gain.gain.exponentialRampToValueAtTime(.001,Math.max(when,a.currentTime)+.045);
            osc.connect(gain).connect(a.destination);
            osc.start(Math.max(when,a.currentTime));
            osc.stop(Math.max(when,a.currentTime)+.05);
          }
          nextBeat++;
        }
      }
      if(t>=duration){
        stop();
        if(guitarAction(song.id,'played')){setNotice('');setPhase('guess');}else{setNotice('No se pudo guardar. Intenta repetir.');setPhase('ready');}
        return;
      }
      frame.current=requestAnimationFrame(loop);
    }
    loop();
  }

  function openSong(s){
    if(!s)return;
    if(!guitarAction(s.id,'open')){setNotice('No se pudo guardar.');return;}
    stop();setSong(s);setAnswer('');setNotice('');setElapsed(0);setPhase('ready');
  }
  function choose(e){
    e.preventDefault();if(!normalizeTitle(answer))return;
    const correct=normalizeTitle(answer)===normalizeTitle(song.title);
    if(!guitarAction(song.id,'answer',answer)){setNotice('No se pudo guardar la respuesta.');return;}
    setAnswer('');setNotice(correct?'':'No es esa canción. −100 puntos. ¿Necesitas una pista?');if(correct)setPhase('done');
  }
  function reset(){stop();setNotice('');setAnswer('');setPhase('browse');}

  function pause(){stop();setPhase('paused');}

  return (
    <section className="guitar-game panel">
      <header className="guitar-head">
        <button onClick={()=>{stop();onExit()}}>← Arcade</button>
        <h2>⚡ Guitar Dex</h2>
        <span className="guitar-head-tag">DEMO</span>
      </header>

      {phase==='browse' && <><section className="guitar-hero panel"><div><h3>¡Descifra la canción!</h3><p>Toca, escucha y escribe el título.</p><small>Fragmentos de prueba, no transcripciones verificadas.</small><p>{songs.filter(s=>entry(state,s.id).solved).length}/{songs.length} descubiertas</p></div><ToxtricityPixel className="toxtricity-pixel"/></section><button className="guitar-primary-action" disabled={songs.every(s=>entry(state,s.id).solved)} onClick={()=>openSong(randomPending(state))}>🎸 JUGAR</button>{songs.map((s,i)=>Object.hasOwn(state.guitar??{},s.id)&&!entry(state,s.id).solved?<button key={s.id} onClick={()=>openSong(s)}>↻ Retomar desafío {String(i+1).padStart(2,'0')} · {scoreFor(entry(state,s.id))} pts</button>:null)}{songs.every(s=>entry(state,s.id).solved)&&<p>¡Colección completa!</p>}</>}

      {phase==='ready' && (
        <>
          <section className="guitar-session-hero panel">
            <div>
              <p className="eyebrow">DESAFÍO MUSICAL</p>
              <h3>Canción misteriosa</h3>
              <p>Toca el fragmento y adivina la canción cuando termine.</p>
              <div className="guitar-chip-row">
                
                <span className="guitar-chip">{song.bpm} BPM</span>
                <span className="guitar-chip">Capo {song.capo}</span>
                <span className="guitar-chip">Hasta {Math.floor(level.reward*scoreFor(progress)/1000)} ₱</span>
              </div>
            </div>
            <div className="guitar-mascot-card compact">
              <ToxtricityPixel className="toxtricity-pixel"/>
              <p><strong>Toxtricity</strong><br/>¡Escucha lo que tocas!</p>
            </div>
          </section>
          {notice&&<p role="status">{notice}</p>}
          <small>Arreglo de prueba · ritmo pendiente de validación musical</small><div className="guitar-preview">{uniqueChords.map(c=><Diagram key={c} name={c}/>)}</div>
          <div className="guitar-settings panel">
            <label><input type="checkbox" checked={sound} onChange={e=>setSound(e.target.checked)}/> Metrónomo audible</label>
            <label>Velocidad <select value={speed} onChange={e=>setSpeed(Number(e.target.value))}>{[.5,.75,1].map(v=><option key={v} value={v}>{v*100}%</option>)}</select></label>
            <label>Volumen <input type="range" min="0" max="0.15" step="0.01" value={volume} onChange={e=>setVolume(Number(e.target.value))}/></label>
          </div>
          <div className="guitar-actions">
            <button onClick={reset}>↩ Guardar y salir</button>
            <button className="guitar-primary-action" onClick={()=>start()}>▶ Iniciar fragmento</button>
          </div>
        </>
      )}

      {phase==='guess' && (
        <section className="guitar-guess panel">
          <p className="eyebrow">MOMENTO DE ADIVINAR</p>
          <h2>¿Qué canción acabas de tocar?</h2>
          <button onClick={()=>start()}>↻ Repetir fragmento</button>
          <p>{scoreFor(progress)} / 1000 puntos · {progress.attempts} intentos fallidos</p>
          <form className="guitar-settings" onSubmit={choose}><label>Título de la canción<input value={answer} maxLength={100} autoComplete="off" onChange={e=>setAnswer(e.target.value)} placeholder="Escribe tu respuesta"/></label><button disabled={!normalizeTitle(answer)}>Comprobar</button></form>
          <p role="status">{notice}</p>
          <div className="guitar-hints">{song.hints.slice(0,progress.hints).map((h,i)=><p key={i}>💡 {h}</p>)}</div>
          <button disabled={progress.hints>=3||balance<HINT_PRICE} onClick={()=>{if(!guitarAction(song.id,'hint'))setNotice('No se pudo comprar la pista.')}}>💡 Pista · {HINT_PRICE} ₱ ({progress.hints}/3)</button><small>Saldo: {balance} ₱</small>
          <button onClick={reset}>Guardar y salir</button>
        </section>
      )}

      {phase==='done' && (
        <section className="guitar-results panel">
          <p className="eyebrow">RESULTADO</p>
          <h2>¡Correcto!</h2>
          <p>{song.title} — {song.artist}</p>
          <RewardTicket game="guitar" id={"discovery:"+song.id} saved={progress.solved} stats={[["Canción",song.title],["Puntuación",progress.score],["Dificultad",song.difficulty]]} onRetry={reset} onExit={onExit}/>
          <p>Resultado guardado. La ejecución de guitarra no se evalúa automáticamente en esta demo.</p>
          <div className="guitar-actions">
            <button onClick={reset}>Otra canción</button>

          </div>
        </section>
      )}

      {(phase==='playing' || phase==='paused') && (
        <>
          <section className="guitar-live panel">
            <div className="guitar-live-top">
              <div>
                <p className="eyebrow">CANCIÓN MISTERIOSA</p>
                <h3>Escucha tu guitarra</h3>
              </div>
              <div className="guitar-status-badges">
                <span>{bpm} BPM</span>
                <span>{Math.floor(Math.max(0,elapsed))}/{Math.ceil(duration)} s</span>
              </div>
            </div>
            <progress max="1" value={pos.progress}/>
            {elapsed<0 ? (
              <h2 className="guitar-count">{Math.ceil(-elapsed*bpm/60)}</h2>
            ) : (
              <>
                <div className="guitar-pair">
                  <div>
                    <small>ACTUAL</small>
                    <Diagram name={pos.current}/>
                  </div>
                  <div>
                    <small>SIGUIENTE</small>
                    <Diagram name={pos.next}/>
                  </div>
                </div>
                <p>Cambio en {pos.remaining.toFixed(1)} tiempos</p>
                <div className="guitar-strums">
                  {song.strums.filter(s=>Math.floor(s.tick/1920)===pos.measure).map((s,i)=>(
                    <div key={s.tick} className={pos.subdivision===i?'active':''} title={verbFor[s.direction]}>
                      <small>{subdivisionLabels[i]}</small>
                      <strong>{iconFor[s.direction]}</strong>
                    </div>
                  ))}
                </div>
                <div className="guitar-beats">{[0,1,2,3].map(i=><span key={i} className={i===pos.beat?'active':''}>●</span>)}</div>
              </>
            )}
          </section>
          <div className="guitar-actions">
            {phase==='paused'?<button onClick={()=>start(true)}>▶ Continuar</button>:<button onClick={pause}>Ⅱ Pausa</button>}
            <button onClick={reset}>Guardar y salir</button>
          </div>
        </>
      )}
    </section>
  );
}
