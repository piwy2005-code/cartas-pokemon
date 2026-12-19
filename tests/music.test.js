import test from 'node:test';import assert from 'node:assert/strict';import {musicAction,progress,matches,payMusic} from '../src/services/music.js';import {INITIAL} from '../src/services/economy.js';
test('normaliza respuestas',()=>assert.ok(matches('cancion','Canción - Radio Edit')));
test('pistas persistentes y sin doble coste',()=>{let s=musicAction(INITIAL,'song:x','hint','year');s=musicAction(s,'song:x','hint','year');assert.equal(progress(s,'song:x').points,800);s=musicAction(s,'song:x','wrong');assert.equal(progress(s,'song:x').points,700)});
test('audio limitado y acierto permanente',()=>{let s=INITIAL;for(let i=0;i<8;i++)s=musicAction(s,'song:x','hint','audio');assert.equal(progress(s,'song:x').seconds,20);s=musicAction(s,'song:x','solve');assert.equal(musicAction(s,'song:x','wrong'),s)});
test('premio idempotente',()=>{let s=payMusic(INITIAL,'x',1000);assert.equal(payMusic(s,'x',1000),s)});

import {randomHint,suggestions,hintCount} from '../src/services/music.js';
test('tres pistas totales incluyendo audio',()=>{let s=INITIAL;for(const k of ['audio','year','audio','artist'])s=musicAction(s,'song:x','hint',k);assert.equal(hintCount(progress(s,'song:x')),3);assert.equal(randomHint(progress(s,'song:x'),['audio','artist']),null)});
test('prefijos normalizados',()=>assert.deepEqual(suggestions(['Ángel','Animal','Banana'],'an'),['Ángel','Animal']));
test('diamantes separados e idempotentes',()=>{const s=payMusic(INITIAL,'sarah-round',5000,'sarah');assert.equal(s.diamondTransactions[0].amount,50);assert.equal(s.transactions.length,0);assert.equal(payMusic(s,'sarah-round',5000,'sarah'),s)});
test('progreso musical independiente',()=>{const s=musicAction(INITIAL,'sarah:song:x','solve');assert.equal(progress(s,'sarah:song:x').perfect,true);assert.equal(progress(s,'song:x').solved,false)});
