export const testing=()=>!!import.meta.env?.DEV&&typeof location!=='undefined'&&new URLSearchParams(location.search).get('tester')==='1';
export const gameStorage=()=>testing()?window.sessionStorage:window.localStorage;
export function testDate(){if(!testing())return null;const raw=new URLSearchParams(location.search).get('festivalDate')||'2026-12-24T18:00:00Z';return Number.isFinite(Date.parse(raw))?new Date(raw):null;}
