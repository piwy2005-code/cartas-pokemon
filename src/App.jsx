import Progress from './pages/Progress.jsx';
import React,{useEffect,useState} from 'react';
import {GameProvider} from './context/GameContext.jsx';
import Shell from './components/Shell.jsx';
import {Arcade,Bank,Market,Adventure,Planner} from './pages/Sections.jsx';
const pages={progress:Progress,arcade:Arcade,bank:Bank,market:Market,adventure:Adventure,planner:Planner};
function route(){const key=location.hash.slice(1);return Object.hasOwn(pages,key)?key:'arcade';}
export default function App(){const [page,setPage]=useState(route);useEffect(()=>{const change=()=>setPage(route());window.addEventListener('hashchange',change);return()=>window.removeEventListener('hashchange',change)},[]);const Page=pages[page];return <GameProvider><a className="skip" href="#main" onClick={e=>{e.preventDefault();document.getElementById('main').scrollIntoView();document.getElementById('main').focus();}}>Saltar al contenido</a><Shell page={page}><Page/></Shell></GameProvider>}
