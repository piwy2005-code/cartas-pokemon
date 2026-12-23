import React from 'react';
import {news,newsIndex} from '../services/bankNews.js';
import {testDate} from '../services/testFlags.js';
const sprites=[376,52,225,143,54,65,132,79,52,376];
export default function BankNews(){const [index,I]=React.useState(()=>newsIndex(testDate()??new Date()));const [closed,C]=React.useState(-1);React.useEffect(()=>{const t=setInterval(()=>I(newsIndex(testDate()??new Date())),1000);return()=>clearInterval(t)},[]);if(index<0||closed===index)return null;const [who,title,body]=news[index];return <section className="panel bank-news" role="region" aria-label="Comunicado del PokéBank"><button className="news-close" aria-label="Cerrar comunicado" onClick={()=>C(index)}>×</button><p className="eyebrow">EL POKÉECONOMISTA · PB-{String(index+1).padStart(3,'0')}</p><img alt={who} src={`https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/versions/generation-v/black-white/${sprites[index]}.png`}/><h2>{title}</h2><p>{body}</p></section>}
