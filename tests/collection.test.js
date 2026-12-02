import test from 'node:test';
import assert from 'node:assert/strict';
import {collection,optionsFor,recognitionScore} from '../src/games/guitar/collection.js';
import {songs} from '../src/games/guitar/engine.js';

test('demo catalog has five songs with three hints each',()=>{
  assert.equal(collection.length,5);
  assert.equal(new Set(collection.map(s=>s.id)).size,5);
  assert.equal(songs.length,5);
  assert.ok(collection.every(s=>s.hints.length===3));
  for(const s of collection){
    const o=optionsFor(s.id,()=>0.25);
    assert.equal(new Set(o.map(x=>x.id)).size,4);
    assert.ok(o.some(x=>x.id===s.id));
  }
});

test('recognition scoring rewards having played and deducts hints',()=>{
  assert.equal(recognitionScore(true,0,false),0);
  assert.equal(recognitionScore(false,0,true),600);
  assert.equal(recognitionScore(true,2,true),800);
  assert.equal(recognitionScore(true,3,true),700);
});
