import fs from 'node:fs';
import {normalize} from '../src/services/music.js';
const read=name=>JSON.parse(fs.readFileSync(new URL('../src/data/'+name,import.meta.url),'utf8'));
const key=s=>normalize(s.title.replace(/\s*[-–]\s*(?:remaster(?:ed)?|live|acoustic|radio edit).*$/i,''))+'|'+normalize(s.artist);
const l=read('music.json'),r=read('sarahMusic.json');
for(const list of [l,r]){const ids=new Set();for(const s of list){if(typeof s.id!=='string'||!s.id||ids.has(s.id)||!s.title||!s.artist||!s.album||typeof s.audio!=='string'||typeof s.cover!=='string')throw Error('Registro inválido o ID repetido: '+s.id);ids.add(s.id);}}
const pairs={};for(const s of r){const matches=l.filter(t=>t.id===s.id||key(t)===key(s)).map(t=>t.id);if(matches.length)pairs[s.id]=matches;}
fs.writeFileSync(new URL('../src/data/soulmates.json',import.meta.url),JSON.stringify(pairs));console.log('Luis:',l.length,'Sarah:',r.length,'Coincidencias:',Object.keys(pairs).length);

fs.writeFileSync(new URL('../src/data/soulmatePairs.js',import.meta.url),'export default '+JSON.stringify(pairs)+';\n');
