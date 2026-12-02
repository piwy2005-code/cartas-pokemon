import React from 'react';
import {chapters} from '../data/story.js';
import {dailyChapters} from '../data/seasons.js';
const icons={signal:'📡',archive:'🗝️',vault:'🛡️',interference:'🌀','protocol-zero':'🪪','polar-2026-3':'🧭','polar-2026-7':'💎','polar-2026-14':'🔷','polar-2026-21':'🔶','polar-2026-23':'📨','polar-2026-24':'🌟','polar-2026-27':'💌','polar-2026-31':'🧭','vault-secret':'✨'};
export function StoryInventory({state,showLocked=false}){
 const a=state.adventure;
 const entries=[...chapters.map(c=>({...c,owned:a.completed.includes(c.id)})),...dailyChapters.filter(c=>c.item&&a.dailyCompleted?.includes(c.id)).map(c=>({...c,owned:true})),...(a.secrets.includes('vault-secret')?[{id:'vault-secret',item:'Estrella oculta',owned:true}]:[])].filter(c=>c.owned||showLocked);
 return entries.length?<div className="inventory story-inventory">{entries.map(c=><div key={c.id} data-owned={c.owned}><span aria-hidden="true">{c.owned?(icons[c.id]||'🎒'):'🔒'}</span><small>{c.owned?c.item:'Desconocido'}</small></div>)}</div>:<p>Todavía no hay objetos de aventura.</p>;
}
